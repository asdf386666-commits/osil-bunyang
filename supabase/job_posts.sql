-- ============================================================
-- 분양라운지 · 구인글 등록 Supabase 설정 (v73)
--   Supabase Dashboard → SQL Editor 에 통째로 붙여 넣고 [Run] 한 번!
--   1) public.job_posts 테이블 + 권한 + RLS 정책
--   2) Storage 공개 버킷 job-images + 업로드/조회 정책
-- 여러 번 실행해도 안전합니다(멱등).
-- ============================================================

-- 1) 구인글 테이블
create table if not exists public.job_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null default '',
  author_login text not null default '',
  title text not null default '',
  site_name text not null default '',
  region text not null default '',
  district text not null default '',
  status text not null default 'published' check (status in ('published', 'hidden')),
  data jsonb not null default '{}'::jsonb,
  draft jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists job_posts_status_created_idx on public.job_posts (status, created_at desc);
create index if not exists job_posts_user_idx on public.job_posts (user_id);

-- 2) 권한 — anon 은 공개 조회만, authenticated 는 조회 + 등록/수정/삭제(RLS가 본인 것만 허용)
grant usage on schema public to anon, authenticated;
grant select on public.job_posts to anon, authenticated;
grant insert, update, delete on public.job_posts to authenticated;

-- 3) RLS — 누구나 status='published' 공개 조회, 쓰기는 작성자 본인(user_id = auth.uid())만
alter table public.job_posts enable row level security;

drop policy if exists "job_posts public read" on public.job_posts;
create policy "job_posts public read"
  on public.job_posts for select
  to anon, authenticated
  using (status = 'published');

drop policy if exists "job_posts owner insert" on public.job_posts;
create policy "job_posts owner insert"
  on public.job_posts for insert
  to authenticated
  with check (auth.uid() = user_id and status = 'published');

drop policy if exists "job_posts owner update" on public.job_posts;
create policy "job_posts owner update"
  on public.job_posts for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id and status = 'published');

drop policy if exists "job_posts owner delete" on public.job_posts;
create policy "job_posts owner delete"
  on public.job_posts for delete
  to authenticated
  using (auth.uid() = user_id);

-- 4) updated_at 자동 갱신 트리거
create or replace function public.job_posts_touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists job_posts_touch_updated_at on public.job_posts;
create trigger job_posts_touch_updated_at
  before update on public.job_posts
  for each row execute function public.job_posts_touch_updated_at();

-- 5) 구인글 이미지 저장소 — 공개 버킷 job-images (없으면 만들고, 있으면 공개·제한 유지)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('job-images', 'job-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do update
  set public = true,
      file_size_limit = 5242880,
      allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

-- 6) Storage 정책 — 누구나 조회, 로그인 회원은 자기 폴더({uid}/파일)에만 업로드/수정/삭제
--    (정책 생성 권한이 없는 환경이어도 앞의 테이블 생성이 롤백되지 않도록 예외를 잡아 알림만 남깁니다)
do $$
begin
  execute 'drop policy if exists "job_images public read" on storage.objects';
  execute 'create policy "job_images public read" on storage.objects for select to public using (bucket_id = ''job-images'')';
  execute 'drop policy if exists "job_images owner insert" on storage.objects';
  execute 'create policy "job_images owner insert" on storage.objects for insert to authenticated with check (bucket_id = ''job-images'' and (storage.foldername(name))[1] = auth.uid()::text)';
  execute 'drop policy if exists "job_images owner update" on storage.objects';
  execute 'create policy "job_images owner update" on storage.objects for update to authenticated using (bucket_id = ''job-images'' and (storage.foldername(name))[1] = auth.uid()::text) with check (bucket_id = ''job-images'' and (storage.foldername(name))[1] = auth.uid()::text)';
  execute 'drop policy if exists "job_images owner delete" on storage.objects';
  execute 'create policy "job_images owner delete" on storage.objects for delete to authenticated using (bucket_id = ''job-images'' and (storage.foldername(name))[1] = auth.uid()::text)';
exception when others then
  raise notice 'job-images storage policy skipped: % (버킷은 생성됨 — Storage 정책은 Dashboard에서 추가 가능)', sqlerrm;
end $$;

-- 7) PostgREST 스키마 캐시 새로고침 — 테이블을 바로 인식
notify pgrst, 'reload schema';

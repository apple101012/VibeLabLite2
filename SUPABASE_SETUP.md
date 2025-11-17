# Supabase Storage Setup

## Create Audio Files Bucket

1. Go to your Supabase project: https://lpcbjdzccqmkydhhsbtg.supabase.co
2. Navigate to **Storage** in the left sidebar
3. Click **New Bucket**
4. Configure the bucket:
   - **Name**: `audio-files`
   - **Public**: ❌ **UNCHECK** (make it private)
   - Click **Create Bucket**

## Set Up RLS Policies

After creating the bucket, set up Row Level Security policies:

### 1. Allow Authenticated Upload
```sql
CREATE POLICY "Authenticated users can upload audio files"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'audio-files' AND
  (storage.foldername(name))[1] = auth.uid()::text
);
```

### 2. Allow Authenticated Download
```sql
CREATE POLICY "Authenticated users can download their own audio files"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'audio-files' AND
  (storage.foldername(name))[1] = auth.uid()::text
);
```

### 3. Allow Authenticated Delete
```sql
CREATE POLICY "Authenticated users can delete their own audio files"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'audio-files' AND
  (storage.foldername(name))[1] = auth.uid()::text
);
```

## Apply Policies via Dashboard

1. Go to **Storage** → **Policies**
2. Click **New Policy** for the `audio-files` bucket
3. Select **Custom** policy
4. Paste each SQL statement above, one at a time
5. Click **Review** then **Save policy**

## Alternative: SQL Editor

You can also run all policies at once from the SQL Editor:

1. Go to **SQL Editor** in Supabase dashboard
2. Click **New Query**
3. Paste all three CREATE POLICY statements
4. Click **Run**

## Verify Setup

After setup, the bucket should:
- ✅ Exist in Storage section
- ✅ Be private (not public)
- ✅ Have 3 RLS policies configured
- ✅ Allow authenticated users to upload/download/delete their own files

## Troubleshooting

If you see 400 errors:
- Check bucket name is exactly `audio-files`
- Verify RLS policies are enabled
- Ensure user is authenticated
- Check file paths match pattern: `{user_id}/{project_id}/{filename}`

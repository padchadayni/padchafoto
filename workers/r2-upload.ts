/**
 * PADCHAFOTO - R2 Upload Worker
 * 
 * Worker script สำหรับ upload รูปภาพไปยัง R2 Bucket
 * ใช้สำหรับ Admin Panel เพื่อ upload รูปผลงาน
 * 
 * Deploy:
 * wrangler publish workers/r2-upload.ts
 */

interface Env {
  PADCHAFOTO_BUCKET: R2Bucket;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': 'https://padchafoto.pages.dev',
      'Access-Control-Allow-Methods': 'GET, PUT, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400',
    };

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: corsHeaders,
      });
    }

    // POST /upload - Upload file to R2
    if (request.method === 'POST' && url.pathname === '/upload') {
      try {
        const formData = await request.formData();
        const file = formData.get('file') as File;

        if (!file) {
          return new Response(
            JSON.stringify({ error: 'No file provided' }),
            { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
          );
        }

        // Generate unique filename
        const timestamp = Date.now();
        const random = Math.random().toString(36).substring(2, 8);
        const ext = file.name.split('.').pop();
        const filename = `${timestamp}-${random}.${ext}`;

        // Upload to R2
        const arrayBuffer = await file.arrayBuffer();
        await env.PADCHAFOTO_BUCKET.put(filename, arrayBuffer, {
          httpMetadata: {
            contentType: file.type,
          },
        });

        // Return public URL
        const publicUrl = `https://r2.padchafoto.com/${filename}`;

        return new Response(
          JSON.stringify({
            success: true,
            filename,
            url: publicUrl,
            size: file.size,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json', ...corsHeaders },
          }
        );
      } catch (error) {
        console.error('Upload error:', error);
        return new Response(
          JSON.stringify({ error: 'Upload failed' }),
          { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
        );
      }
    }

    // GET /list - List all files in R2
    if (request.method === 'GET' && url.pathname === '/list') {
      try {
        const list = await env.PADCHAFOTO_BUCKET.list();
        const files = list.objects.map((obj) => ({
          key: obj.key,
          size: obj.size,
          uploaded: obj.uploaded,
          url: `https://r2.padchafoto.com/${obj.key}`,
        }));

        return new Response(JSON.stringify({ files }), {
          status: 200,
          headers: { 'Content-Type': 'application/json', ...corsHeaders },
        });
      } catch (error) {
        console.error('List error:', error);
        return new Response(
          JSON.stringify({ error: 'List failed' }),
          { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
        );
      }
    }

    // DELETE /delete/:key - Delete file from R2
    if (request.method === 'DELETE' && url.pathname.startsWith('/delete/')) {
      try {
        const key = url.pathname.replace('/delete/', '');
        await env.PADCHAFOTO_BUCKET.delete(key);

        return new Response(
          JSON.stringify({ success: true, deleted: key }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json', ...corsHeaders },
          }
        );
      } catch (error) {
        console.error('Delete error:', error);
        return new Response(
          JSON.stringify({ error: 'Delete failed' }),
          { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
        );
      }
    }

    // 404
    return new Response(JSON.stringify({ error: 'Not found' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  },
};

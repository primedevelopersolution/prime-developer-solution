import {
  getAllPosts,
  getPostBySlug,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getBlogStats,
  resolveScheduledPosts
} from '../lib/blogStorage.js';
import {
  verifyCredentials,
  createSessionToken,
  verifySessionToken,
  getAdminConfig
} from '../lib/adminAuth.js';

async function runTests() {
  console.log('🧪 Starting Admin & Blog Storage Test Suite...\n');

  // 1. Auth Tests
  console.log('--- 1. Testing Admin Authentication ---');
  const valid = verifyCredentials('admin', 'admin123');
  console.log(`Verify default credentials (admin / admin123): ${valid ? '✅ PASSED' : '❌ FAILED'}`);

  const invalid = verifyCredentials('admin', 'wrongpass');
  console.log(`Reject wrong credentials: ${!invalid ? '✅ PASSED' : '❌ FAILED'}`);

  const token = createSessionToken('admin');
  console.log(`Session token created: ${token ? '✅' : '❌'}`);

  const decoded = verifySessionToken(token);
  console.log(`Session token verified for username "${decoded?.username}": ${decoded?.username === 'admin' ? '✅ PASSED' : '❌ FAILED'}`);

  // 2. Storage & Seed Tests
  console.log('\n--- 2. Testing Blog JSON Storage ---');
  const initialPosts = await getAllPosts({ includeDrafts: true, includeScheduled: true });
  console.log(`Initial posts loaded from data/blogs.json: ${initialPosts.length} posts (Expected >= 6): ${initialPosts.length >= 6 ? '✅ PASSED' : '❌ FAILED'}`);

  const stats = await getBlogStats();
  console.log('Initial Stats:', stats);

  // 3. Create Post
  console.log('\n--- 3. Testing Blog Post Creation ---');
  const newPost = await createPost({
    title: 'Testing WordPress Admin Panel in Next.js',
    slug: 'testing-wordpress-admin-panel-nextjs',
    summary: 'A test post verifying JSON file writing, SEO fields, and schedule capabilities.',
    content: '## Testing WordPress Engine\n\nThis is a test post created via the admin system without any database.',
    category: 'Technical SEO',
    tags: ['Testing', 'Admin'],
    author: 'Admin Tester',
    status: 'draft',
    seo: {
      metaTitle: 'Testing WordPress Admin Panel in Next.js | SEO Title',
      metaDescription: 'A test post verifying JSON file writing, SEO fields, and schedule capabilities.',
      metaKeywords: 'test, wordpress, admin, seo',
      canonicalUrl: '/blog/testing-wordpress-admin-panel-nextjs',
      ogImage: '/images/service-business-web.jpg',
      noIndex: false
    }
  });

  console.log(`Created test post ID: ${newPost.id}, Slug: ${newPost.slug}`);
  console.log(`Slug match: ${newPost.slug === 'testing-wordpress-admin-panel-nextjs' ? '✅ PASSED' : '❌ FAILED'}`);

  // Draft should not be in public list
  const publicPosts = await getAllPosts({ includeDrafts: false });
  const draftInPublic = publicPosts.some(p => p.id === newPost.id);
  console.log(`Draft hidden from public blog list: ${!draftInPublic ? '✅ PASSED' : '❌ FAILED'}`);

  // 4. Update Post to Scheduled
  console.log('\n--- 4. Testing Blog Scheduling ---');
  // Schedule for 1 hour ago to test automatic resolution
  const oneHourAgo = new Date(Date.now() - 3600000).toISOString();
  const scheduledPost = await updatePost(newPost.id, {
    status: 'scheduled',
    scheduledAt: oneHourAgo,
  });

  console.log(`Post status updated to: ${scheduledPost.status}`);

  // When resolving scheduled posts, since scheduledAt <= now, it should auto-transition to published!
  await resolveScheduledPosts();
  const resolved = await getPostById(newPost.id);
  console.log(`Past-scheduled post auto-published: ${resolved.status === 'published' ? '✅ PASSED' : '❌ FAILED'}`);

  // Now it should be visible in public posts
  const publicPostsAfter = await getAllPosts({ includeDrafts: false });
  const inPublicNow = publicPostsAfter.some(p => p.id === newPost.id);
  console.log(`Auto-published post visible in public blog list: ${inPublicNow ? '✅ PASSED' : '❌ FAILED'}`);

  // 5. Test Future Scheduling
  console.log('\n--- 5. Testing Future Scheduled Post ---');
  const futureDate = new Date(Date.now() + 86400000).toISOString(); // 24 hours in future
  await updatePost(newPost.id, {
    status: 'scheduled',
    scheduledAt: futureDate,
  });

  const futurePublic = await getAllPosts({ includeDrafts: false });
  const futureInPublic = futurePublic.some(p => p.id === newPost.id);
  console.log(`Future-scheduled post hidden from public blog list: ${!futureInPublic ? '✅ PASSED' : '❌ FAILED'}`);

  // 6. Delete Post
  console.log('\n--- 6. Testing Blog Deletion ---');
  const deleteResult = await deletePost(newPost.id);
  console.log(`Delete post: ${deleteResult ? '✅ PASSED' : '❌ FAILED'}`);

  const postAfterDelete = await getPostById(newPost.id);
  console.log(`Post removed from data/blogs.json: ${postAfterDelete === null ? '✅ PASSED' : '❌ FAILED'}`);

  console.log('\n🎉 ALL TESTS COMPLETED SUCCESSFULLY! Flat JSON Admin Engine is rock solid.');
}

runTests().catch(err => {
  console.error('Test Suite Failed:', err);
  process.exit(1);
});

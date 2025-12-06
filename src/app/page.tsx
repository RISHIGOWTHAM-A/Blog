
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';

import Header from './components/Header';
import Hero from './components/hero';
import PostsGrid from './components/PostsGrid';
import { fetchPosts } from './lib/getposts';
import FAQ from './components/FAQ';
import HeroBanner from './components/HeroBanner';
import Footer from './components/Footer';

export default async function Page() {
  const supabase = await createClient();
  
  // Get the user's session and user data
  const { 
    data: { session } 
  } = await supabase.auth.getSession();

  // Get the current user
  const { 
    data: { user } 
  } = await supabase.auth.getUser();

  // Redirect to login if not authenticated
  if (!user || !session) {
    return redirect("/auth/signin");
  }

  // Fetch posts
  const posts = await fetchPosts();

  return (
    <>
      <Header />
      <Hero />
      <PostsGrid posts={posts} />
      <FAQ />
      <HeroBanner />
      <Footer />
    </>
  );
}

import type React from 'react';
import type { ServiceItem } from '../types';
import { BLOG_POSTS, type BlogPost } from '../data/blogData';

/**
 * Prevents a full browser reload on unmodified primary-button clicks while
 * preserving native browser behavior for new-tab / modifier clicks and crawlers.
 */
export function handleSpaClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  navigate: () => void
): void {
  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
    e.preventDefault();
    navigate();
  }
}

/**
 * Returns 2-3 related services for any service detail page, prioritizing the
 * same category first and filling from complementary services so every page
 * always displays 3 related internal links.
 */
export function getRelatedServicesList(
  allServices: ServiceItem[],
  currentService: ServiceItem,
  count = 3
): ServiceItem[] {
  const others = allServices.filter((s) => s.id !== currentService.id);
  const sameCategory = others.filter((s) => s.category === currentService.category);
  const complementary = others.filter((s) => s.category !== currentService.category);
  return [...sameCategory, ...complementary].slice(0, count);
}

/**
 * Finds the matching editorial guide for a given service ID.
 */
export function getMatchingGuideForService(
  serviceId: string,
  posts: BlogPost[] = BLOG_POSTS
): BlogPost | undefined {
  return posts.find((post) => post.relatedServiceId === serviceId);
}

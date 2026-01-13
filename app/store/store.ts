import { create } from 'zustand';
import { addMinutes, parseISO, format, isWithinInterval } from 'date-fns';

export interface ScheduledPost {
    id: string;
    platform: 'YouTube' | 'Instagram' | 'TikTok';
    date: string; // YYYY-MM-DD format
    time: string; // HH:mm format
    content?: string;
}

interface ConflictResult {
    hasConflict: boolean;
    conflictingPosts: ScheduledPost[];
    suggestedTime?: string;
}

interface StoreState {
    posts: ScheduledPost[];
    addPost: (post: Omit<ScheduledPost, 'id'>) => void;
    updatePost: (id: string, post: Partial<ScheduledPost>) => void;
    deletePost: (id: string) => void;
    checkConflict: (date: string, time: string, excludeId?: string) => ConflictResult;
    findNextSafeTime: (date: string, time: string) => string;
}

const CONFLICT_WINDOW_MINUTES = 30;

export const useStore = create<StoreState>((set, get) => ({
    posts: [],

    addPost: (post) => {
        const newPost: ScheduledPost = {
            ...post,
            id: `post-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        };
        set((state) => ({ posts: [...state.posts, newPost] }));
    },

    updatePost: (id, updates) => {
        set((state) => ({
            posts: state.posts.map((post) =>
                post.id === id ? { ...post, ...updates } : post
            ),
        }));
    },

    deletePost: (id) => {
        set((state) => ({
            posts: state.posts.filter((post) => post.id !== id),
        }));
    },

    checkConflict: (date, time, excludeId) => {
        const posts = get().posts.filter((p) => excludeId ? p.id !== excludeId : true);
        const targetDateTime = parseISO(`${date}T${time}`);
        const conflictingPosts: ScheduledPost[] = [];

        for (const post of posts) {
            const postDateTime = parseISO(`${post.date}T${post.time}`);
            const beforeWindow = addMinutes(postDateTime, -CONFLICT_WINDOW_MINUTES);
            const afterWindow = addMinutes(postDateTime, CONFLICT_WINDOW_MINUTES);

            // Check if target time is within ±30 minutes of any existing post
            if (
                isWithinInterval(targetDateTime, { start: beforeWindow, end: afterWindow }) ||
                targetDateTime.getTime() === postDateTime.getTime()
            ) {
                conflictingPosts.push(post);
            }
        }

        const hasConflict = conflictingPosts.length > 0;
        const suggestedTime = hasConflict ? get().findNextSafeTime(date, time) : undefined;

        return {
            hasConflict,
            conflictingPosts,
            suggestedTime,
        };
    },

    findNextSafeTime: (date, time) => {
        const posts = get().posts;
        let candidateDateTime = parseISO(`${date}T${time}`);

        // Try incrementing by 15-minute intervals up to 24 hours
        for (let i = 0; i < 96; i++) {
            candidateDateTime = addMinutes(candidateDateTime, 15);
            const candidateTime = format(candidateDateTime, 'HH:mm');
            const candidateDate = format(candidateDateTime, 'yyyy-MM-dd');

            const result = get().checkConflict(candidateDate, candidateTime);
            if (!result.hasConflict) {
                return `${candidateDate} at ${candidateTime}`;
            }
        }

        // If no safe time found in 24 hours, return 24 hours later
        const fallback = addMinutes(parseISO(`${date}T${time}`), 1440);
        return `${format(fallback, 'yyyy-MM-dd')} at ${format(fallback, 'HH:mm')}`;
    },
}));

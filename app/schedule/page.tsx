'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore, ScheduledPost } from '../store/store';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import Table from '../components/Table';
import EmptyState from '../components/EmptyState';
import Toast from '../components/Toast';
import Modal from '../components/Modal';

export default function SchedulePage() {
    const router = useRouter();
    const { posts, addPost, deletePost, updatePost, checkConflict } = useStore();

    // Form state
    const [platform, setPlatform] = useState<'YouTube' | 'Instagram' | 'TikTok'>('YouTube');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [content, setContent] = useState('');

    // Validation & UI state
    const [errors, setErrors] = useState<{ date?: string; time?: string }>({});
    const [toast, setToast] = useState<{ visible: boolean; message: string; type: 'success' | 'error' | 'info' }>({
        visible: false,
        message: '',
        type: 'info',
    });
    const [isChecking, setIsChecking] = useState(false);
    const [editingPost, setEditingPost] = useState<ScheduledPost | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Validation
    const validateForm = (): boolean => {
        const newErrors: { date?: string; time?: string } = {};

        if (!date) {
            newErrors.date = 'Date is required';
        }
        if (!time) {
            newErrors.time = 'Time is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle form submission
    const handleCheckConflict = () => {
        if (!validateForm()) {
            setToast({ visible: true, message: 'Please fill in all required fields', type: 'error' });
            return;
        }

        setIsChecking(true);

        // Simulate brief loading for UX
        setTimeout(() => {
            const result = checkConflict(date, time, editingPost?.id);

            if (result.hasConflict) {
                // Navigate to results page with conflict data
                const params = new URLSearchParams({
                    date,
                    time,
                    platform,
                    hasConflict: 'true',
                    suggestedTime: result.suggestedTime || '',
                    conflictCount: result.conflictingPosts.length.toString(),
                });
                router.push(`/results?${params.toString()}`);
            } else {
                // No conflict - add/update the post
                if (editingPost) {
                    updatePost(editingPost.id, { platform, date, time, content });
                    setToast({ visible: true, message: 'Post updated successfully!', type: 'success' });
                    setEditingPost(null);
                } else {
                    addPost({ platform, date, time, content });
                    setToast({ visible: true, message: 'Post scheduled successfully!', type: 'success' });
                }

                // Reset form
                setPlatform('YouTube');
                setDate('');
                setTime('');
                setContent('');
            }

            setIsChecking(false);
        }, 500);
    };

    // Handle edit
    const handleEdit = (post: ScheduledPost) => {
        setEditingPost(post);
        setPlatform(post.platform);
        setDate(post.date);
        setTime(post.time);
        setContent(post.content || '');
        setIsModalOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Handle delete
    const handleDelete = (post: ScheduledPost) => {
        deletePost(post.id);
        setToast({ visible: true, message: 'Post deleted', type: 'info' });
    };

    return (
        <main className="container" style={{ paddingTop: 'var(--space-4)', paddingBottom: 'var(--space-4)' }}>
            <h1 style={{ marginBottom: 'var(--space-4)' }}>Schedule Your Posts</h1>

            {/* Add/Edit Post Form */}
            <Card style={{ marginBottom: 'var(--space-4)' }}>
                <h2 style={{ fontSize: 'var(--font-size-large)', marginBottom: 'var(--space-3)' }}>
                    {editingPost ? 'Edit Post' : 'Add New Post'}
                </h2>

                <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
                    <Input
                        label="Platform"
                        inputType="select"
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value as 'YouTube' | 'Instagram' | 'TikTok')}
                        options={[
                            { value: 'YouTube', label: 'YouTube' },
                            { value: 'Instagram', label: 'Instagram' },
                            { value: 'TikTok', label: 'TikTok' },
                        ]}
                    />

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)' }}>
                        <Input
                            label="Date"
                            inputType="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            error={errors.date}
                            required
                        />

                        <Input
                            label="Time"
                            inputType="time"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            error={errors.time}
                            required
                        />
                    </div>

                    <Input
                        label="Content Title (Optional)"
                        inputType="text"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="e.g., My awesome video"
                    />

                    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                        <Button
                            variant="primary"
                            onClick={handleCheckConflict}
                            loading={isChecking}
                        >
                            {editingPost ? 'Update Post' : 'Check Conflicts & Schedule'}
                        </Button>

                        {editingPost && (
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setEditingPost(null);
                                    setPlatform('YouTube');
                                    setDate('');
                                    setTime('');
                                    setContent('');
                                }}
                            >
                                Cancel
                            </Button>
                        )}
                    </div>
                </div>
            </Card>

            {/* Scheduled Posts List */}
            <Card>
                <h2 style={{ fontSize: 'var(--font-size-large)', marginBottom: 'var(--space-3)' }}>
                    Scheduled Posts ({posts.length})
                </h2>

                {posts.length === 0 ? (
                    <EmptyState
                        title="No posts scheduled yet"
                        message="Add your first scheduled post above to get started"
                    />
                ) : (
                    <Table<ScheduledPost>
                        columns={[
                            { key: 'platform', label: 'Platform' },
                            { key: 'date', label: 'Date' },
                            { key: 'time', label: 'Time' },
                            { key: 'content', label: 'Content' },
                        ]}
                        data={posts.map((post) => ({
                            ...post,
                            content: post.content || '—',
                        }))}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                )}
            </Card>

            {/* Toast Notifications */}
            <Toast
                message={toast.message}
                type={toast.type}
                isVisible={toast.visible}
                onClose={() => setToast({ ...toast, visible: false })}
            />

            {/* Modal (if needed for future features) */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Confirm Action"
            >
                <p>Are you sure you want to proceed?</p>
            </Modal>
        </main>
    );
}

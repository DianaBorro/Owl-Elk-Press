import React, { useState } from 'react';
import '../styles/NovelNestDashboard.css';

interface DashboardProps {
    isLoggedIn: boolean;
    navigateTo: (path: string) => void;
}

export function NovelNestDashboard({ isLoggedIn, navigateTo }: DashboardProps) {
    const [wordCount, setWordCount] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(false);

    const handleGoogleLogin = () => {
        window.location.href = `${import.meta.env.VITE_API_URL}/api/v1/auth/google`;
    };

    const handleSaveWords = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/progress`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('novel_nest_token')}`
                },
                body: JSON.stringify({ wordCount }),
            });
            if (!response.ok) throw new Error('Failed to update words');
            alert('Words logged successfully! 📝');
        } catch (err) {
            console.error(err);
            alert('Error updating progress.');
        } finally {
            setLoading(false);
        }
    };

    if (!isLoggedIn) {
        return (
            <div className="novel-nest-page-anonymous">
                <div className="anonymous-card">
                    <h2>Welcome to November Novel Nest</h2>
                    <p>This space is dedicated to community writers tracking their daily NaNoWriMo goals. Please sign in to lock in your workspace.</p>
                    <button className="auth-google-btn" onClick={handleGoogleLogin}>
                        Sign in with Google
                    </button>
                    <button className="back-home-btn" onClick={() => navigateTo('/')}>
                        ← Back to Owl & Elk Press
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="novel-nest-page-authenticated">
            <div className="dashboard-header-row">
                <button className="back-home-link" onClick={() => navigateTo('/')}>
                    ← Back to Main Publisher Site
                </button>
                <button className="logout-btn" onClick={() => {
                    localStorage.removeItem('novel_nest_token');
                    window.location.reload();
                }}>
                    Logout
                </button>
            </div>

            <div className="dashboard-main-content">
                <h1>November Novel Nest Tracker</h1>
                <p className="subtitle">Your private sanctuary for word-count accountability.</p>

                <form onSubmit={handleSaveWords} className="word-entry-form">
                    <div className="form-group">
                        <label htmlFor="words">Total cumulative words written up to today:</label>
                        <input
                            type="number"
                            id="words"
                            value={wordCount}
                            onChange={(e) => setWordCount(parseInt(e.target.value) || 0)}
                        />
                    </div>
                    <button type="submit" className="submit-words-btn" disabled={loading}>
                        {loading ? 'Saving Progress...' : 'Update Word Log'}
                    </button>
                </form>

                <div className="chart-wrapper-box">
                    <p>[ Live Line Chart Progress Visualization Tool ]</p>
                </div>
            </div>
        </div>
    );
}

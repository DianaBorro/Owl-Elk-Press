import '../styles/NovelNestBanner.css';

export function NovelNestBanner() {
    const handleGoToPage = () => {
        window.history.pushState({}, '', '/novelnest');
        window.dispatchEvent(new PopStateEvent('popstate'));
    };

    return (
        <div className="novel-nest-banner">
            <div className="banner-content">
        <span className="banner-text">
          Ready for NaNoWriMo? Track your words live on <strong>November Novel Nest</strong>! 🎯
        </span>
                <button
                    className="banner-login-btn"
                    onClick={handleGoToPage}
                >
                    Sign in with Google
                </button>
            </div>
        </div>
    );
}

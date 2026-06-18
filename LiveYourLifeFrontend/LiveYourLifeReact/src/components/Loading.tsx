import "../css/components-css/Loading.css";

const Loading = () => {
    return (
        <div className="loading-container">
            <div className="loading-inner">
                <div className="loading-spinner"></div>
                <p className="loading-text">Loading...</p>
            </div>
        </div>
    )
}

export default Loading
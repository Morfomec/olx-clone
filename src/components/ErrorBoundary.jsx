import React from "react";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        console.error("UI Crash: ", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="p-10 text-center">
                    <h1 className="text-xl font-bold">
                        Somthing went wrong
                    </h1>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
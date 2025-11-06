const formatTimestamp = (timestamp: number): string => {
    const now = new Date();
    const timeDiff = Math.floor((now.getTime() - timestamp) / 60000); // difference in minutes

    if (timeDiff < 1) return "just now";
    if (timeDiff === 1) return "1 min ago";
    return `${timeDiff} min ago`;
};

export { formatTimestamp };
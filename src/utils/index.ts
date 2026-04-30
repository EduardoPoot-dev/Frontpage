export const getRelativeTime = (date: Date) => {
  const now = new Date();
  const postDate = new Date(date);
  const secondsElapsed = Math.floor((now.getTime() - postDate.getTime()) / 1000);

  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60,
    second: 1
  };

  for (const [unit, secondsInUnit] of Object.entries(intervals)) {
    const count = Math.floor(secondsElapsed / secondsInUnit);

    if (count >= 1) {
      return `${count} ${unit}${count > 1 ? 's' : ''} ago`;
    }
  }

  return "just now";
}

export const formatUsername = (text: string) => {
  const words = text.trim().split(/\s+/);

  // Handle empty input
  if (words.length === 0 || words[0] === "") {
    return "";
  }

  if (words.length >= 2) {
    const firstInitial = words[0].charAt(0);
    const secondInitial = words[1].charAt(0);
    return (firstInitial + secondInitial).toUpperCase();
  } else {
    return words[0].substring(0, 2).toUpperCase();
  }
}
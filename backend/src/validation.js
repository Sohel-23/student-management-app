function validateStudent(name, email, course) {
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof course !== "string"
    ) {
        return false;
    }

    if (!name.trim() || !course.trim()) {
        return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return false;
    }

    return true;
}

module.exports = { validateStudent };

export type PasswordRequirement = {
    label: string
    met: boolean
}

export type PasswordStrengthResult = {
    score: number
    maxScore: number
    label: "Very weak" | "Weak" | "Fair" | "Good" | "Strong"
    color: string
    requirements: PasswordRequirement[]
}

export function evaluatePasswordStrength(password: string): PasswordStrengthResult {
    const requirements: PasswordRequirement[] = [
        { label: "At least 8 characters", met: password.length >= 8 },
        { label: "At most 16 characters", met: password.length <= 16 },
        { label: "At least 1 lowercase letter", met: /[a-z]/.test(password) },
        { label: "At least 1 uppercase letter", met: /[A-Z]/.test(password) },
        { label: "At least 1 number", met: /\d/.test(password) },
        { label: "At least 1 special character", met: /[^A-Za-z0-9]/.test(password) }
    ]

    let score = 0

    if (password.length >= 8 && password.length <= 16) score += 2
    if (/[a-z]/.test(password)) score += 1
    if (/[A-Z]/.test(password)) score += 1
    if (/\d/.test(password)) score += 1
    if (/[^A-Za-z0-9]/.test(password)) score += 1

    if (password.length >= 12) score += 1
    if (password.length > 16) score -= 2
    if (password.length > 0 && password.length < 8) score -= 1

    score = Math.max(0, Math.min(score, 7))

    if (score <= 1) {
        return {
            score,
            maxScore: 7,
            label: "Very weak",
            color: "#dc2626",
            requirements
        }
    }

    if (score <= 3) {
        return {
            score,
            maxScore: 7,
            label: "Weak",
            color: "#ea580c",
            requirements
        }
    }

    if (score <= 4) {
        return {
            score,
            maxScore: 7,
            label: "Fair",
            color: "#d97706",
            requirements
        }
    }

    if (score <= 5) {
        return {
            score,
            maxScore: 7,
            label: "Good",
            color: "#65a30d",
            requirements
        }
    }

    return {
        score,
        maxScore: 7,
        label: "Strong",
        color: "#16a34a",
        requirements
    }
}
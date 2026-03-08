import { evaluatePasswordStrength } from "@/utils/passwordStrength.ts"

type PasswordStrengthIndicatorProps = {
    password: string
}

export function PasswordStrengthIndicator({
                                              password
                                          }: PasswordStrengthIndicatorProps) {
    if (!password) return null

    const strength = evaluatePasswordStrength(password)
    const progress = (strength.score / strength.maxScore) * 100

    return (
        <div style={{ marginTop: 8 }}>
            <div
                style={{
                    height: 8,
                    width: "100%",
                    backgroundColor: "#e5e7eb",
                    borderRadius: 9999,
                    overflow: "hidden"
                }}
            >
                <div
                    style={{
                        height: "100%",
                        width: `${progress}%`,
                        backgroundColor: strength.color,
                        transition: "width 0.2s ease"
                    }}
                />
            </div>

            <p style={{ color: strength.color, marginTop: 6, marginBottom: 8 }}>
                Strength: {strength.label}
            </p>

            <ul style={{ paddingLeft: 18, margin: 0 }}>
                {strength.requirements.map((requirement) => (
                    <li
                        key={requirement.label}
                        style={{
                            color: requirement.met ? "#16a34a" : "#6b7280",
                            marginBottom: 4
                        }}
                    >
                        {requirement.met ? "✓" : "•"} {requirement.label}
                    </li>
                ))}
            </ul>
        </div>
    )
}
import { useState } from "react"
import { PasswordStrengthIndicator } from "@/components/PasswordStrengthIndicator"
import { userApi } from "@/features/user/userApi"
import styles from "@/styles/form.module.css"

export function ChangePasswordPage() {
    const [oldPassword, setOldPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(null)

    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,16}$/

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setSuccess(null)

        if (!passwordRegex.test(newPassword)) {
            setError(
                "Password must be 8-16 chars and include at least 1 lowercase, 1 uppercase, 1 number, and 1 special character"
            )
            return
        }

        try {
            await userApi.updatePassword(oldPassword, newPassword)
            setSuccess("Password updated successfully")
            setOldPassword("")
            setNewPassword("")
        } catch (err: any) {
            if (err.response?.status === 400) {
                setError("Validation failed")
            } else if (err.response?.status === 401) {
                setError("Unauthorized")
            } else {
                setError("Wrong current password")
            }
        }
    }

    return (
        <div className={styles.wrapper}>
            <h2 className={styles.title}>Change Password</h2>

            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.field}>
                    <label className={styles.label}>Current Password</label>
                    <input
                        className={styles.input}
                        type="password"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        required
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>New Password</label>
                    <input
                        className={styles.input}
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                    />
                </div>

                <PasswordStrengthIndicator password={newPassword} />

                {error && <p className={styles.error}>{error}</p>}
                {success && <p className={styles.success}>{success}</p>}

                <button className={styles.button} type="submit">
                    Update Password
                </button>
            </form>
        </div>
    )
}
import { reload, sendEmailVerification } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import { auth } from "./firebase.js";

export async function sendVerificationEmail(user = auth.currentUser) {
    if (!user?.email) {
        throw new Error("Sign in with an email address before requesting verification.");
    }
    await sendEmailVerification(user);
}

export function configureEmailVerification({ emailElement, messageElement, resendButton, checkButton, onVerified }) {
    const showMessage = (text, error = false) => {
        messageElement.textContent = text;
        messageElement.classList.toggle("is-error", error);
    };

    resendButton.addEventListener("click", async () => {
        resendButton.disabled = true;
        showMessage("Sending a verification email...");
        try {
            await sendVerificationEmail();
            showMessage(`Verification email sent to ${auth.currentUser.email}. Check your inbox and spam folder.`);
        } catch (error) {
            showMessage(`Could not send the verification email: ${error.message}`, true);
        } finally {
            resendButton.disabled = false;
        }
    });

    checkButton.addEventListener("click", async () => {
        const user = auth.currentUser;
        if (!user) {
            showMessage("Your sign-in expired. Sign in again to check verification.", true);
            return;
        }
        checkButton.disabled = true;
        showMessage("Checking your email verification...");
        try {
            await reload(user);
            if (!user.emailVerified) {
                showMessage("Your email is not verified yet. Open the link we sent, then try again.");
                return;
            }
            showMessage("Email verified. Opening the arcade...");
            onVerified();
        } catch (error) {
            showMessage(`Could not check email verification: ${error.message}`, true);
        } finally {
            checkButton.disabled = false;
        }
    });

    return (user) => {
        emailElement.textContent = user.email || "your email address";
    };
}

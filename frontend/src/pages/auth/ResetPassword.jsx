import { useState } from "react";
import {
    Link,
    useNavigate,
    useSearchParams,
} from "react-router-dom";

import { resetPassword } from "../../services/authService";

import logo from "../../assets/img.png";

import {
    Lock,
    Eye,
    EyeOff,
    KeyRound,
    ArrowLeft,
    CheckCircle2,
    AlertCircle,
    ShieldCheck,
} from "lucide-react";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
    Alert,
    AlertDescription,
} from "@/components/ui/alert";

export default function ResetPassword() {

    const navigate = useNavigate();

    const [searchParams] =
        useSearchParams();

    const token =
        searchParams.get("token");

    const email =
        searchParams.get("email");

    const [loading, setLoading] =
        useState(false);

    const [message, setMessage] =
        useState("");

    const [error, setError] =
        useState("");

    const [showPassword, setShowPassword] =
        useState(false);

    const [showConfirmPassword,
        setShowConfirmPassword] =
        useState(false);

    const [form, setForm] = useState({
        password: "",
        password_confirmation: "",
    });

    const passwordsMismatch =
        form.password_confirmation.length > 0 &&
        form.password !== form.password_confirmation;

    async function handleSubmit(e) {

        e.preventDefault();

        setLoading(true);
        setMessage("");
        setError("");

        try {

            await resetPassword({

                token,
                email,

                password: form.password,

                password_confirmation:
                    form.password_confirmation,

            });

            setMessage(
                "Votre mot de passe a été réinitialisé avec succès."
            );

            setTimeout(() => {

                navigate("/login");

            }, 2000);

        } catch (err) {

            setError(

                err.response?.data?.message ??

                "Le lien de réinitialisation est invalide ou a expiré."

            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-blue-750 px-6">

            <Card className="w-full max-w-md border-0 shadow-2xl">

                <CardContent className="p-8">

                    <div className="flex flex-col items-center text-center">

                        <img
                            src={logo}
                            alt="Company Logo"
                            className="h-28 object-contain"
                        />

                        <h1 className="mt-4 text-3xl font-bold">

                            Nouveau mot de passe

                        </h1>

                        <p className="mt-2 text-muted-foreground">

                            Choisissez un nouveau mot de passe sécurisé.

                        </p>

                    </div>

                    {message && (

                        <Alert className="mt-6 border-emerald-200 bg-emerald-50 text-emerald-800">

                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />

                            <AlertDescription>

                                {message}

                            </AlertDescription>

                        </Alert>

                    )}

                    {error && (

                        <Alert
                            variant="destructive"
                            className="mt-6"
                        >

                            <AlertCircle className="h-4 w-4" />

                            <AlertDescription>

                                {error}

                            </AlertDescription>

                        </Alert>

                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="mt-8 space-y-6"
                    >

                        <div className="space-y-2">

                            <Label htmlFor="password">

                                Nouveau mot de passe

                            </Label>

                            <div className="relative">

                                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                                <Input
                                    id="password"
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    className="pl-10 pr-12"
                                    value={form.password}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            password:
                                                e.target.value,
                                        })
                                    }
                                    required
                                    minLength={8}
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >

                                    {showPassword ? (

                                        <EyeOff className="h-4 w-4" />

                                    ) : (

                                        <Eye className="h-4 w-4" />

                                    )}

                                </button>

                            </div>

                        </div>

                        <div className="space-y-2">

                            <Label htmlFor="confirm">

                                Confirmer le mot de passe

                            </Label>

                            <div className="relative">

                                <KeyRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                                <Input
                                    id="confirm"
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    className={`pl-10 pr-12 ${
                                        passwordsMismatch
                                            ? "border-red-300 focus-visible:ring-red-200"
                                            : ""
                                    }`}
                                    value={
                                        form.password_confirmation
                                    }
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            password_confirmation:
                                                e.target.value,
                                        })
                                    }
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword
                                        )
                                    }
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >

                                    {showConfirmPassword ? (

                                        <EyeOff className="h-4 w-4" />

                                    ) : (

                                        <Eye className="h-4 w-4" />

                                    )}

                                </button>

                            </div>

                            {passwordsMismatch && (

                                <p className="text-xs text-red-600">
                                    Les mots de passe ne correspondent pas.
                                </p>

                            )}

                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-gradient-to-r from-teal-500 to-blue-600 hover:opacity-90 transition-opacity"
                            size="lg"
                            disabled={loading || passwordsMismatch}
                        >

                            <KeyRound className="mr-2 h-4 w-4" />

                            {loading
                                ? "Réinitialisation..."
                                : "Réinitialiser le mot de passe"}

                        </Button>

                        <div className="rounded-lg border bg-muted/30 p-4">

                            <div className="flex items-start gap-3">

                                <ShieldCheck className="mt-0.5 h-5 w-5 text-teal-600" />

                                <div>

                                    <p className="font-medium">
                                        Conseils de sécurité
                                    </p>

                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Utilisez un mot de passe comportant au
                                        moins 8 caractères avec des lettres,
                                        des chiffres et des caractères spéciaux.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </form>

                    <div className="mt-8 border-t pt-6">

                        <Button
                            asChild
                            variant="ghost"
                            className="w-full"
                        >

                            <Link
                                to="/login"
                                className="flex items-center justify-center gap-2"
                            >

                                <ArrowLeft className="h-4 w-4" />

                                Retour à la connexion

                            </Link>

                        </Button>

                    </div>

                </CardContent>

            </Card>

        </div>

    );

}
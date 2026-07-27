import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import logo from "../../assets/img.png";

import {
    Mail,
    Lock,
    LogIn,
    Eye,
    EyeOff,
    ShieldCheck,
    AlertCircle,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
    Alert,
    AlertDescription,
} from "@/components/ui/alert";

export default function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [showPassword, setShowPassword] =
        useState(false);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    async function handleSubmit(e) {

        e.preventDefault();

        setLoading(true);
        setError("");

        try {

            const user = await login(form);

            if (user.role === "admin") {

                navigate("/admin/dashboard");

            } else if (user.role === "chef") {

                navigate("/chef/dashboard");

            } else {

                navigate("/dashboard");

            }

        } catch {

            setError(
                "Identifiants invalides. Vérifiez votre email et votre mot de passe."
            );

        } finally {

            setLoading(false);

        }

    }

    return ( 

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-blue-750 px-6">

            <Card className="w-full max-w-md shadow-2xl border-0">

                <CardContent className="p-8">

                    {/* Logo */}

                    <div className="flex flex-col items-center text-center">

                        <img
                            src={logo}
                            alt="Logo"
                            className="h-28 object-contain"
                        />

                        <h1 className="mt-4 text-3xl font-bold tracking-tight">

                            Service d'Assistance Informatique

                        </h1>

                        <p className="mt-2 text-muted-foreground">

                            Connectez-vous à votre espace professionnel

                        </p>

                    </div>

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

                        {/* Email */}

                        <div className="space-y-2">

                            <Label htmlFor="email">

                                Adresse e-mail

                            </Label>

                            <div className="relative">

                                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="exemple@gmail.com"
                                    className="pl-10"
                                    value={form.email}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            email:
                                                e.target.value,
                                        })
                                    }
                                    required
                                />

                            </div>

                        </div>

                        {/* Password */}

                        <div className="space-y-2">

                            <Label htmlFor="password">

                                Mot de passe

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
                                    placeholder="Votre mot de passe"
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

                        <div className="flex items-center justify-end">

                            <Link
                                to="/forgot-password"
                                className="text-sm text-teal-700 hover:text-teal-800 font-medium"
                            >

                                Mot de passe oublié ?

                            </Link>

                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-gradient-to-r from-teal-500 to-blue-600 hover:opacity-90 transition-opacity"
                            size="lg"
                            disabled={loading}
                        >

                            <LogIn className="mr-2 h-4 w-4" />

                            {loading
                                ? "Connexion..."
                                : "Se connecter"}

                        </Button>

                        <div className="rounded-lg border bg-muted/30 p-4">

                            <div className="flex items-start gap-3">

                                <ShieldCheck className="mt-0.5 h-5 w-5 text-teal-600" />

                                <div>

                                    <p className="font-medium">
                                        Accès sécurisé
                                    </p>

                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Cette plateforme est réservée aux employés
                                        autorisés de l'entreprise.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </form>

                    <div className="mt-8 border-t pt-6 text-center">

                        <p className="text-sm text-muted-foreground">
                            Vous n'avez pas de compte ?
                        </p>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Contactez votre administrateur système pour obtenir
                            un accès.
                        </p>

                    </div>

                </CardContent>

            </Card>

        </div>

    );

}
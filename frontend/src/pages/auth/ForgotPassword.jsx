import { useState } from "react";
import { Link } from "react-router-dom";

import { forgotPassword } from "../../services/authService";

import logo from "../../assets/img.png";

import {
    Mail,
    Send,
    ArrowLeft,
    CheckCircle2,
    AlertCircle,
    ShieldCheck,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
    Alert,
    AlertDescription,
} from "@/components/ui/alert";

export default function ForgotPassword() {

    const [email, setEmail] = useState("");

    const [loading, setLoading] =
        useState(false);

    const [success, setSuccess] =
        useState("");

    const [error, setError] =
        useState("");

    async function handleSubmit(e) {

        e.preventDefault();

        setLoading(true);
        setSuccess("");
        setError("");

        try {

            const response = await forgotPassword({
                email,
            });

            setSuccess(
                response.data.message ??
                "Un lien de réinitialisation a été envoyé à votre adresse e-mail."
            );

        } catch (err) {

            setError(
                err.response?.data?.message ??
                "Impossible d'envoyer le lien de réinitialisation."
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-blue-750 px-6">

            <Card className="w-full max-w-md shadow-2xl border-0">

                <CardContent className="p-8">

                    <div className="flex flex-col items-center text-center">

                        <img
                            src={logo}
                            alt="Company Logo"
                            className="h-28 object-contain"
                        />

                        <h1 className="mt-4 text-3xl font-bold tracking-tight">

                            Mot de passe oublié

                        </h1>

                        <p className="mt-2 text-muted-foreground">

                            Saisissez votre adresse e-mail afin de recevoir un
                            lien de réinitialisation.

                        </p>

                    </div>

                    {success && (

                        <Alert className="mt-6 border-emerald-200 bg-emerald-50 text-emerald-800">

                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />

                            <AlertDescription>

                                {success}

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

                            <Label htmlFor="email">

                                Adresse e-mail

                            </Label>

                            <div className="relative">

                                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="exemple@entreprise.com"
                                    className="pl-10"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(
                                            e.target.value
                                        )
                                    }
                                    disabled={loading}
                                    required
                                />

                            </div>

                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-gradient-to-r from-teal-500 to-blue-600 hover:opacity-90 transition-opacity"
                            size="lg"
                            disabled={loading}
                        >

                            <Send className="mr-2 h-4 w-4" />

                            {loading
                                ? "Envoi..."
                                : "Envoyer le lien de réinitialisation"}

                        </Button>

                        <div className="rounded-lg border bg-muted/30 p-4">

                            <div className="flex items-start gap-3">

                                <ShieldCheck className="mt-0.5 h-5 w-5 text-teal-600" />

                                <div>

                                    <p className="font-medium">
                                        Sécurité du compte
                                    </p>

                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Si cette adresse e-mail est associée à un
                                        compte, vous recevrez un lien permettant
                                        de réinitialiser votre mot de passe.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </form>

                    <div className="mt-8 border-t pt-6 text-center">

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
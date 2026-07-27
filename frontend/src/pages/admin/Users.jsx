import { useEffect, useState } from "react";
import {
  createUser,
  getDepartments,
  getUsers,
  updateUser,
  deleteUser,
} from "../../services/adminService";
import { getResponseData } from "../../services/reportService";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Badge } from "@/components/ui/badge";

import {
  UserPlus,
  Users as UsersIcon,
  Shield,
  Briefcase,
  Trash2,
} from "lucide-react";

const blank = {
  name: "",
  email: "",
  number: "",
  password: "",
  role: "employee",
  department_id: "",
};

export default function Users() {
  const [users, setUsers] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const [u, d] = await Promise.all([
        getUsers(),
        getDepartments(),
      ]);

      setUsers(getResponseData(u));
      setDepartments(getResponseData(d));
    } catch {
      setError("Impossible de charger les utilisateurs.");
    }
  }

  async function submit(e) {
    e.preventDefault();

    setBusy(true);
    setError("");
    setNotice("");

    try {
      const response = await createUser({
        ...form,
        department_id: form.department_id || null,
      });

      setUsers((items) =>
        [...items, getResponseData(response)].sort((a, b) =>
          a.name.localeCompare(b.name)
        )
      );

      setForm(blank);

      setNotice("Utilisateur créé avec succès.");
    } catch (x) {
      setError(
        x.response?.data?.message ||
          Object.values(x.response?.data?.errors || {})
            .flat()
            .join(" ") ||
          "Impossible de créer l'utilisateur."
      );
    } finally {
      setBusy(false);
    }
  }

  async function update(user, field, value) {
    try {
      const payload = {
    role: field === "role"
        ? value
        : user.role,

    department_id:
        field === "department_id"
            ? value || null
            : user.department_id,
};

const response = await updateUser(user.id, payload);
      const updated = getResponseData(response);

      setUsers((current) =>
        current.map((u) =>
          u.id === user.id ? updated : u
        )
      );
    } catch (e) {
  console.log(e.response?.data);

  setError(
    e.response?.data?.message ||
    Object.values(e.response?.data?.errors || {})
      .flat()
      .join(" ") ||
    "Impossible de mettre à jour."
  );
}
  }

  async function handleDelete(id) {
    if (!window.confirm("Supprimer cet utilisateur ?"))
      return;

    try {
      await deleteUser(id);

      setUsers((current) =>
        current.filter((u) => u.id !== id)
      );
    } catch (e) {
      alert(
        e.response?.data?.message ||
          "Impossible de supprimer."
      );
    }
  }

  function roleBadge(role) {
    switch (role) {
      case "admin":
        return (
          <Badge className="bg-red-500 hover:bg-red-500">
            Administrateur
          </Badge>
        );

      case "chef":
        return (
          <Badge className="bg-amber-500 hover:bg-amber-500">
            Chef
          </Badge>
        );

      default:
        return (
          <Badge className="bg-blue-500 hover:bg-blue-500">
            Employé
          </Badge>
        );
    }
  }

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 p-8 text-white shadow-2xl">

        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10"></div>

        <div className="absolute -bottom-14 left-20 h-52 w-52 rounded-full bg-white/5"></div>

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <div className="mb-3 inline-flex items-center rounded-full bg-white/15 px-4 py-1 text-sm backdrop-blur">

              <Shield className="mr-2 h-4 w-4" />

              Administration

            </div>

            <h1 className="text-4xl font-extrabold tracking-tight">

              Gestion des utilisateurs

            </h1>

            <p className="mt-3 max-w-2xl text-white/80">

              Créez des employés, attribuez les départements, modifiez les rôles
              et gérez toute votre organisation depuis une seule interface.

            </p>

          </div>

          

        </div>

      </div>

      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">

        {/* Form */}

        <Card className="rounded-3xl border border-slate-200 shadow-xl p-0 overflow-hidden">

                <CardHeader className="border-b bg-slate-200 rounded-t-3xl pt-2">
             

            <CardTitle className="flex items-center gap-3 text-2xl">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white">

                <UserPlus className="h-6 w-6"/>

              </div>

              Nouvel utilisateur
            </CardTitle>

          </CardHeader>

          <CardContent className="p-8">

            <form
              onSubmit={submit}
              className="space-y-6"
            >

              <div className="space-y-2">

                <Label className="font-semibold">

                  Nom complet

                </Label>

                <Input
                  className="h-11 rounded-xl"
                  value={form.name}
                  onChange={(e)=>
                    setForm({
                      ...form,
                      name:e.target.value,
                    })
                  }
                />

              </div>

              <div className="space-y-2">

                <Label className="font-semibold">

                  Adresse email

                </Label>

                <Input
                  type="email"
                  className="h-11 rounded-xl"
                  placeholder="exmple@email.com"
                  value={form.email}
                  onChange={(e)=>
                    setForm({
                      ...form,
                      email:e.target.value,
                    })
                  }
                />

              </div>

              <div className="space-y-2">

                <Label className="font-semibold">

                  Numéro

                </Label>

                <Input
                  className="h-11 rounded-xl"
                  placeholder="55123456"
                  value={form.number}
                  onChange={(e)=>
                    setForm({
                      ...form,
                      number:e.target.value,
                    })
                  }
                />

              </div>

              <div className="space-y-2">

                <Label className="font-semibold">

                  Mot de passe

                </Label>

                <Input
                  type="password"
                  className="h-11 rounded-xl"
                  placeholder="********"
                  value={form.password}
                  onChange={(e)=>
                    setForm({
                      ...form,
                      password:e.target.value,
                    })
                  }
                />

              </div>

              <div className="grid gap-5 md:grid-cols-2">

                <div className="space-y-2">

                  <Label className="font-semibold">

                    Rôle

                  </Label>

                  <Select
                    value={form.role}
                    onValueChange={(value)=>
                      setForm({
                        ...form,
                        role:value,
                      })
                    }
                  >

                    <SelectTrigger className="h-11 rounded-xl">

                      <SelectValue/>

                    </SelectTrigger>

                    <SelectContent>

                      <SelectItem value="employee">

                        Employé

                      </SelectItem>

                      <SelectItem value="chef">

                        Chef

                      </SelectItem>

                      <SelectItem value="admin">

                        Administrateur

                      </SelectItem>

                    </SelectContent>

                  </Select>

                </div>

                <div className="space-y-2">

                  <Label className="font-semibold">

                    Département

                  </Label>

                  <Select
                    value={form.department_id}
                    onValueChange={(value)=>
                      setForm({
                        ...form,
                        department_id:value,
                      })
                    }
                  >

                    <SelectTrigger className="h-11 rounded-xl">

                      <SelectValue placeholder="Choisir..."/>

                    </SelectTrigger>

                    <SelectContent>

                      {departments.map((d)=>(
                        <SelectItem
                          key={d.id}
                          value={String(d.id)}
                        >
                          {d.name}
                        </SelectItem>
                      ))}

                    </SelectContent>

                  </Select>

                </div>

              </div>

              {error&&(
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                  {error}
                </div>
              )}

              {notice&&(
                <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                  {notice}
                </div>
              )}

              <Button
                className="h-12 w-full rounded-xl bg-indigo-600 text-base hover:bg-indigo-700"
                disabled={busy}
              >

                <UserPlus className="mr-2 h-5 w-5"/>

                {busy?"Création...":"Créer l'utilisateur"}

              </Button>

            </form>

          </CardContent>

        </Card>

        {/* Users */}

        <Card className="rounded-3xl border border-slate-200 shadow-xl p-0 overflow-hidden">

                <CardHeader className="border-b bg-slate-200 rounded-t-3xl pt-2">

            <CardTitle className="flex items-center gap-2">

              <UsersIcon className="h-5 w-5 text-indigo-600" />

              Liste des utilisateurs

            </CardTitle>

            <CardDescription>
              Modifier les rôles et départements.
            </CardDescription>

          </CardHeader>

          <CardContent>

            <div className="overflow-hidden rounded-2xl border">

              <Table>

                <TableHeader className="bg-slate-50">

                  <TableRow>

                    <TableHead className="font-bold">

                      Utilisateur

                    </TableHead>

                    <TableHead className="font-bold">

                      Rôle

                    </TableHead>

                    <TableHead className="font-bold">

                      Département

                    </TableHead>

                    <TableHead className="text-right font-bold">

                      Actions

                    </TableHead>

                  </TableRow>

                </TableHeader>

                <TableBody>

                  {users.map((user)=>(

                    <TableRow
                      key={user.id}
                      className="transition hover:bg-indigo-50/40"
                    >

                      <TableCell>

                        <div className="flex items-center gap-4">

                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 text-lg font-bold text-white shadow">

                            {user.name.charAt(0).toUpperCase()}

                          </div>

                          <div>

                            <p className="font-semibold">

                              {user.name}

                            </p>

                            <p className="text-sm text-muted-foreground">

                              {user.email}

                            </p>

                            <p className="text-xs text-slate-400">

                              {user.number}

                            </p>

                          </div>

                        </div>

                      </TableCell>

                      <TableCell>

                        <div className="space-y-3">

                          {roleBadge(user.role)}

                          <Select
                            value={user.role}
                            onValueChange={(value)=>
                              update(
                                user,
                                "role",
                                value
                              )
                            }
                          >

                            <SelectTrigger className="rounded-xl">

                              <SelectValue/>

                            </SelectTrigger>

                            <SelectContent>

                              <SelectItem value="employee">

                                Employé

                              </SelectItem>

                              <SelectItem value="chef">

                                Chef

                              </SelectItem>

                              <SelectItem value="admin">

                                Administrateur

                              </SelectItem>

                            </SelectContent>

                          </Select>

                        </div>

                      </TableCell>

                      <TableCell>

                        <div className="space-y-3">

                          <Badge
                            variant="secondary"
                            className="px-3 py-1"
                          >

                            <Briefcase className="mr-2 h-3.5 w-3.5"/>

                            {user.department?.name ?? "Aucun"}

                          </Badge>

                          <Select
                            value={
                              user.department_id
                                  ? String(user.department_id)
                                  : "none"
                          }
                            onValueChange={(value)=>
                              update(
                                user,
                                "department_id",
                                value
                              )
                            }
                          >

                            <SelectTrigger className="rounded-xl">

                              <SelectValue placeholder="Choisir"/>

                            </SelectTrigger>

                            <SelectContent>

                              {departments.map((d)=>(

                                <SelectItem
                                  key={d.id}
                                  value={String(d.id)}
                                >

                                  {d.name}

                                </SelectItem>

                              ))}

                            </SelectContent>

                          </Select>

                        </div>

                      </TableCell>

                      <TableCell className="text-right">

                        <Button
                          size="sm"
                          variant="destructive"
                          className="rounded-xl"
                          onClick={()=>
                            handleDelete(user.id)
                          }
                        >

                          <Trash2 className="mr-2 h-4 w-4"/>

                          Supprimer

                        </Button>

                      </TableCell>

                    </TableRow>

                  ))}

                </TableBody>

              </Table>

</div>

          </CardContent>

        </Card>

      </div>

    </div>
  );
}
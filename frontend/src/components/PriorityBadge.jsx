import { Badge } from "@/components/ui/badge";
import { Flag } from "lucide-react";

export default function PriorityBadge({ priority }) {

   const styles = {
    Faible: "bg-green-100 text-green-700",
    Moyenne: "bg-yellow-100 text-yellow-700",
    Élevée: "bg-orange-100 text-orange-700",
    Critique: "bg-red-100 text-red-700",
};


    


    return (

        <Badge
            className={`${styles[priority]} gap-1`}
        >

            <Flag className="h-3 w-3" />

            {priority}

        </Badge>

    );

}
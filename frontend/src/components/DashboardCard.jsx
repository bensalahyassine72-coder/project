export default function DashboardCard({
    title,
    value,
    color,
    icon: Icon,
}) {

    return (
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-sm text-slate-500">
                        {title}
                    </p>

                    <h2 className="mt-2 text-3xl font-bold">
                        {value}
                    </h2>

                </div>


                <div
                    className={`
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-xl
                        text-white
                        ${color}
                    `}
                >

                    <Icon className="h-6 w-6" />

                </div>

            </div>

        </div>
    );
}
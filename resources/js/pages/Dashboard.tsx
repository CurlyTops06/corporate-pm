import { Head } from '@inertiajs/react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { dashboard } from '@/routes';

interface Props {
    role: string;
    stats?: {
        totalProjects: number;
        totalTasks: number;
        totalEmployees: number;
        totalUsersWithoutEmployee: number;
    };
    departmentProjects?: { id: number; title: string; status: string }[];
    pendingTasks?: { id: number; title: string; due_date: string | null }[];
    myTasks?: {
        id: number;
        title: string;
        status: string;
        due_date: string | null;
    }[];
    upcomingDeadlines?: { id: number; title: string; due_date: string }[];
}

// export default function Dashboard() {
//     return (
//         <>
//             <Head title="Dashboard" />
//             <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
//                 <div className="grid auto-rows-min gap-4 md:grid-cols-3">
//                     <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
//                         <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
//                     </div>
//                     <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
//                         <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
//                     </div>
//                     <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
//                         <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
//                     </div>
//                 </div>
//                 <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
//                     <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
//                 </div>
//             </div>
//         </>
//     );
// }
export default function Dashboard({
    role,
    stats,
    departmentProjects,
    pendingTasks,
    myTasks,
    upcomingDeadlines,
}: Props) {
    console.log('role', role);
    console.log('stats', stats);
    return (
        <>
            <Head title="Dashboard" />
            <div className="p-6">
                <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>

                {/* Admin view: company-wide statistics */}
                {role === 'admin' && stats && (
                    <div className="grid grid-cols-4 gap-4">
                        <div className="flex flex-col justify-between gap-4 rounded bg-gray-400/20 p-4 shadow">
                            <p className="text-white">Total Projects</p>
                            <p className="text-3xl font-bold text-primary">
                                {stats.totalProjects}
                            </p>
                        </div>
                        <div className="flex flex-col justify-between gap-4 rounded bg-gray-400/20 p-4 shadow">
                            <p className="text-white">Total Tasks</p>
                            <p className="text-3xl font-bold text-primary">
                                {stats.totalTasks}
                            </p>
                        </div>
                        <div className="flex flex-col justify-between gap-4 rounded bg-gray-400/20 p-4 shadow">
                            <p className="text-white">Total Employees</p>
                            <p className="text-3xl font-bold text-primary">
                                {stats.totalEmployees}
                            </p>
                        </div>
                        <div className="flex flex-col justify-between gap-4 rounded bg-gray-400/20 p-4 shadow">
                            <p className="text-white">
                                Users w/o Employee Record
                            </p>
                            <p className="text-3xl font-bold text-primary">
                                {stats.totalUsersWithoutEmployee}
                            </p>
                        </div>
                    </div>
                )}

                {/* Manager view: department projects and pending tasks */}
                {role === 'manager' && (
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <h2 className="mb-3 text-xl font-semibold">
                                Department Projects
                            </h2>
                            <ul className="space-y-2">
                                {departmentProjects?.map((project) => (
                                    <li
                                        key={project.id}
                                        className="rounded bg-gray-400/20 p-3 shadow"
                                    >
                                        {project.title} -{' '}
                                        <span className="text-sm text-gray-500">
                                            {project.status}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2 className="mb-3 text-xl font-semibold">
                                Pending Tasks
                            </h2>
                            <ul className="space-y-2">
                                {pendingTasks?.map((task) => (
                                    <li
                                        key={task.id}
                                        className="rounded bg-gray-400/20 p-3 shadow"
                                    >
                                        {task.title}
                                        {task.due_date && (
                                            <span className="ml-2 text-sm text-gray-500">
                                                Due: {task.due_date}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}

                {/* Employee view: assigned tasks and upcoming deadlines */}
                {role === 'employee' && (
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <h2 className="mb-3 text-xl font-semibold">
                                My Tasks
                            </h2>
                            <ul className="space-y-2">
                                {myTasks?.map((task) => (
                                    <li
                                        key={task.id}
                                        className="rounded bg-gray-400/20 p-3 shadow"
                                    >
                                        {task.title} -{' '}
                                        <span className="text-sm text-gray-500">
                                            {task.status}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2 className="mb-3 text-xl font-semibold">
                                Upcoming Deadlines
                            </h2>
                            <ul className="space-y-2">
                                {upcomingDeadlines?.map((task) => (
                                    <li
                                        key={task.id}
                                        className="rounded bg-gray-400/20 p-3 shadow"
                                    >
                                        {task.title} -{' '}
                                        <span className="text-sm text-red-500">
                                            Due: {task.due_date}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
Dashboard.layout = {
    breadcrumbs: [
        {
            title: '',
            href: dashboard(),
        },
    ],
};

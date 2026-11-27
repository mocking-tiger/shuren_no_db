import { UserProgressProvider } from "@/providers/UserProgressProvider";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <UserProgressProvider>{children}</UserProgressProvider>;
}
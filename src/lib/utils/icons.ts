import {
    Calculator,
    FlaskConical,
    Dna,
    BadgeDollarSign,
    Globe2,
    Briefcase,
    Languages,
    BookOpenCheck,
    HelpCircle,
    type LucideIcon
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
    Calculator,
    FlaskConical,
    Dna,
    BadgeDollarSign,
    Globe2,
    Briefcase,
    Languages,
    BookOpenCheck
};

export function getIcon(name: string): LucideIcon {
    return iconMap[name] || HelpCircle;
}

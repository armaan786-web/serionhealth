import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface MetricsCardProps {
  title: string;
  value: string | number;
  change?: string;
  description: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  variant?: "default" | "success" | "warning" | "primary";
}

export function MetricsCard({ 
  title, 
  value, 
  change, 
  description, 
  icon: Icon, 
  trend = "neutral",
  variant = "default"
}: MetricsCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "success":
        return "border-success/30 bg-gradient-to-br from-success/10 to-success/5 shadow-lg hover:shadow-xl hover:from-success/15 hover:to-success/8";
      case "warning":
        return "border-warning/30 bg-gradient-to-br from-warning/15 to-warning/8 shadow-lg hover:shadow-xl hover:from-warning/20 hover:to-warning/12";
      case "primary":
        return "border-primary/40 bg-gradient-to-br from-primary/15 to-accent/10 shadow-lg hover:shadow-xl hover:from-primary/20 hover:to-accent/15";
      default:
        return "border-border/30 bg-gradient-to-br from-muted/20 to-background shadow-md hover:shadow-lg";
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case "up":
        return "text-success";
      case "down":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <Card className={`${getVariantStyles()} transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] backdrop-blur-sm border-2`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={`h-5 w-5 ${variant === 'success' ? 'text-success' : variant === 'primary' ? 'text-primary' : 'text-muted-foreground'}`} />
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-2">
          <div className={`text-3xl font-bold ${variant === 'success' ? 'text-success' : variant === 'primary' ? 'text-primary' : variant === 'warning' ? 'text-warning' : 'text-foreground'}`}>{value}</div>
          {change && (
            <Badge variant="outline" className={getTrendColor()}>
              {change}
            </Badge>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
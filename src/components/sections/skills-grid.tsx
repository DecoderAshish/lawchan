import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { skillsByType } from "@/data/site";

export function SkillsGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {skillsByType.map((group) => (
        <Card key={group.category} className="h-full">
          <CardContent className="flex h-full flex-col justify-between p-6">
            <div>
              <h3 className="text-sm font-black tracking-tight text-foreground">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item} variant="glass">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
            {group.note ? (
              <p className="mt-4 text-xs font-medium leading-6 text-muted-foreground">
                {group.note}
              </p>
            ) : null}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

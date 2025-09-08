import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Calendar, Clock, TrendingUp } from 'lucide-react';

interface DashboardStatsProps {
  totalStudents: number;
  totalSessions: number;
  completedSessions: number;
  activeStudents: number;
}

const DashboardStats: React.FC<DashboardStatsProps> = ({
  totalStudents,
  totalSessions,
  completedSessions,
  activeStudents
}) => {
  const completionRate = totalSessions > 0 ? (completedSessions / totalSessions) * 100 : 0;

  const stats = [
    {
      title: "Total de Alunos",
      value: totalStudents,
      icon: Users,
      description: `${activeStudents} ativos`,
      gradient: "from-primary to-primary-glow"
    },
    {
      title: "Encontros Realizados",
      value: completedSessions,
      icon: Calendar,
      description: `de ${totalSessions} total`,
      gradient: "from-secondary to-accent"
    },
    {
      title: "Taxa de Conclusão",
      value: `${Math.round(completionRate)}%`,
      icon: TrendingUp,
      description: "progresso geral",
      gradient: "from-success to-primary"
    },
    {
      title: "Encontros Restantes",
      value: totalSessions - completedSessions,
      icon: Clock,
      description: "para completar",
      gradient: "from-primary to-secondary"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card 
          key={stat.title}
          className="group hover:shadow-hover transition-all duration-300 bg-gradient-card border-0 shadow-card animate-fade-up"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.gradient} shadow-elegant`}>
              <stat.icon className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {stat.value}
            </div>
            <p className="text-xs text-muted-foreground">
              {stat.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default DashboardStats;
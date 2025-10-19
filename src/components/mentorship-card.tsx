import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import ProgressCircle from '@/components/ui/progress-circle';
import { Calendar, Clock, User, CheckCircle, Eye } from 'lucide-react';

interface MentorshipCardProps {
  studentName: string;
  totalSessions: number;
  completedSessions: number;
  nextSessionDate?: string;
  onRegisterSession: () => void;
  onViewProfile: () => void;
}

const MentorshipCard: React.FC<MentorshipCardProps> = ({
  studentName,
  totalSessions,
  completedSessions,
  nextSessionDate,
  onRegisterSession,
  onViewProfile
}) => {
  const remainingSessions = totalSessions - completedSessions;
  const progressPercentage = (completedSessions / totalSessions) * 100;
  const isCompleted = completedSessions >= totalSessions;

  return (
    <Card className="group hover:shadow-hover transition-all duration-300 bg-gradient-card border-0 shadow-card animate-fade-up">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            {studentName}
          </CardTitle>
          <Badge 
            variant={isCompleted ? "default" : "secondary"}
            className={isCompleted ? "bg-success text-success-foreground" : "bg-primary text-primary-foreground"}
          >
            {isCompleted ? "Concluída" : "Ativa"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-center">
          <ProgressCircle percentage={progressPercentage} size={100}>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{completedSessions}</div>
              <div className="text-xs text-muted-foreground">de {totalSessions}</div>
            </div>
          </ProgressCircle>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progresso</span>
            <span className="font-medium text-foreground">{Math.round(progressPercentage)}%</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-success" />
            <div>
              <div className="font-medium text-foreground">{completedSessions}</div>
              <div className="text-muted-foreground">Realizadas</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            <div>
              <div className="font-medium text-foreground">{remainingSessions}</div>
              <div className="text-muted-foreground">Restantes</div>
            </div>
          </div>
        </div>

        {nextSessionDate && (
          <div className="flex items-center gap-2 p-3 bg-accent rounded-lg">
            <Calendar className="w-4 h-4 text-accent-foreground" />
            <div className="text-sm">
              <div className="font-medium text-accent-foreground">Próxima sessão</div>
              <div className="text-accent-foreground/70">{nextSessionDate}</div>
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <Button 
            onClick={onViewProfile}
            variant="outline"
            className="flex-1"
            size="lg"
          >
            <Eye className="w-4 h-4 mr-2" />
            Ver Perfil
          </Button>
          
          {!isCompleted && (
            <Button 
              onClick={onRegisterSession}
              className="flex-1 bg-gradient-primary hover:shadow-elegant transition-all duration-300"
              size="lg"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Registrar
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default MentorshipCard;
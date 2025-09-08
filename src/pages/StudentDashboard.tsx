import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import ProgressCircle from '@/components/ui/progress-circle';
import { ArrowLeft, Calendar, CheckCircle, Clock, User, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Mock data for student - in a real app this would come from props or API
const studentData = {
  name: 'Magno Silva',
  packageName: 'Mentoria Premium',
  totalSessions: 24,
  completedSessions: 8,
  startDate: '10 de Janeiro, 2024',
  nextSession: '15 de Março, 2024 - 14:00',
  completedSessionsList: [
    { id: 1, date: '10 de Janeiro, 2024', topic: 'Introdução ao React', duration: '1h' },
    { id: 2, date: '17 de Janeiro, 2024', topic: 'Components e Props', duration: '1h' },
    { id: 3, date: '24 de Janeiro, 2024', topic: 'State e Hooks', duration: '1h' },
    { id: 4, date: '31 de Janeiro, 2024', topic: 'Event Handling', duration: '1h' },
    { id: 5, date: '07 de Fevereiro, 2024', topic: 'Formulários em React', duration: '1h' },
    { id: 6, date: '14 de Fevereiro, 2024', topic: 'Routing com React Router', duration: '1h' },
    { id: 7, date: '21 de Fevereiro, 2024', topic: 'Context API', duration: '1h' },
    { id: 8, date: '28 de Fevereiro, 2024', topic: 'Custom Hooks', duration: '1h' },
  ]
};

const StudentDashboard = () => {
  const navigate = useNavigate();
  const progressPercentage = (studentData.completedSessions / studentData.totalSessions) * 100;
  const remainingSessions = studentData.totalSessions - studentData.completedSessions;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
          <div className="flex items-center gap-3">
            <User className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold text-foreground">Meu Progresso</h1>
              <p className="text-muted-foreground">{studentData.name}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Progress Overview */}
          <div className="lg:col-span-1">
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  Visão Geral
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <ProgressCircle percentage={progressPercentage} size={120}>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary">{studentData.completedSessions}</div>
                      <div className="text-sm text-muted-foreground">de {studentData.totalSessions}</div>
                    </div>
                  </ProgressCircle>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-accent rounded-lg">
                    <div className="text-sm font-medium text-accent-foreground">Pacote Contratado</div>
                    <div className="text-lg font-semibold text-accent-foreground">{studentData.packageName}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-success/10 rounded-lg">
                      <CheckCircle className="w-6 h-6 text-success mx-auto mb-1" />
                      <div className="text-2xl font-bold text-success">{studentData.completedSessions}</div>
                      <div className="text-xs text-muted-foreground">Realizadas</div>
                    </div>
                    <div className="text-center p-3 bg-primary/10 rounded-lg">
                      <Clock className="w-6 h-6 text-primary mx-auto mb-1" />
                      <div className="text-2xl font-bold text-primary">{remainingSessions}</div>
                      <div className="text-xs text-muted-foreground">Restantes</div>
                    </div>
                  </div>

                  {studentData.nextSession && (
                    <div className="p-4 bg-gradient-primary rounded-lg text-primary-foreground">
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="w-4 h-4" />
                        <span className="font-medium">Próxima Aula</span>
                      </div>
                      <div className="text-sm">{studentData.nextSession}</div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sessions List */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-success" />
                    Aulas Realizadas
                  </span>
                  <Badge variant="secondary" className="bg-success text-success-foreground">
                    {studentData.completedSessions} concluídas
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {studentData.completedSessionsList.map((session, index) => (
                    <div 
                      key={session.id} 
                      className="flex items-center gap-4 p-4 bg-accent/50 rounded-lg border border-accent/20 hover:bg-accent/70 transition-colors"
                    >
                      <div className="flex items-center justify-center w-10 h-10 bg-success rounded-full text-success-foreground font-semibold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{session.topic}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {session.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {session.duration}
                          </span>
                        </div>
                      </div>
                      <CheckCircle className="w-6 h-6 text-success" />
                    </div>
                  ))}
                </div>

                {remainingSessions > 0 && (
                  <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 text-primary mb-2">
                      <Clock className="w-5 h-5" />
                      <span className="font-semibold">Próximas Aulas</span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Você ainda tem <strong>{remainingSessions} aulas</strong> restantes no seu pacote de mentoria.
                    </p>
                    <div className="mt-3">
                      <Progress value={progressPercentage} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1">
                        {Math.round(progressPercentage)}% do pacote concluído
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
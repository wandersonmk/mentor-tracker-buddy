import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MentorshipCard from '@/components/mentorship-card';
import AddMentorshipForm from '@/components/add-mentorship-form';
import DashboardStats from '@/components/dashboard-stats';
import { GraduationCap, Settings } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Mentorship {
  id: string;
  studentName: string;
  totalSessions: number;
  completedSessions: number;
  nextSessionDate?: string;
}

const Index = () => {
  const [mentorships, setMentorships] = useState<Mentorship[]>([
    {
      id: '1',
      studentName: 'Magno Silva',
      totalSessions: 24,
      completedSessions: 1,
      nextSessionDate: '15 de Janeiro, 2024'
    },
    {
      id: '2',
      studentName: 'Ana Costa',
      totalSessions: 16,
      completedSessions: 8,
      nextSessionDate: '18 de Janeiro, 2024'
    },
    {
      id: '3',
      studentName: 'Carlos Santos',
      totalSessions: 12,
      completedSessions: 12,
    }
  ]);

  const { toast } = useToast();

  const handleAddMentorship = (studentName: string, totalSessions: number) => {
    const newMentorship: Mentorship = {
      id: Date.now().toString(),
      studentName,
      totalSessions,
      completedSessions: 0,
      nextSessionDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
    };

    setMentorships(prev => [...prev, newMentorship]);
  };

  const handleRegisterSession = (mentorshipId: string) => {
    setMentorships(prev => 
      prev.map(mentorship => 
        mentorship.id === mentorshipId
          ? { 
              ...mentorship, 
              completedSessions: Math.min(mentorship.completedSessions + 1, mentorship.totalSessions),
              nextSessionDate: mentorship.completedSessions + 1 < mentorship.totalSessions
                ? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })
                : undefined
            }
          : mentorship
      )
    );

    const mentorship = mentorships.find(m => m.id === mentorshipId);
    if (mentorship) {
      toast({
        title: "Encontro registrado!",
        description: `Encontro registrado para ${mentorship.studentName}. Restam ${mentorship.totalSessions - mentorship.completedSessions - 1} encontros.`,
      });
    }
  };

  const totalStudents = mentorships.length;
  const totalSessions = mentorships.reduce((sum, m) => sum + m.totalSessions, 0);
  const completedSessions = mentorships.reduce((sum, m) => sum + m.completedSessions, 0);
  const activeStudents = mentorships.filter(m => m.completedSessions < m.totalSessions).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-primary rounded-lg shadow-elegant">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">MentorHub</h1>
                <p className="text-muted-foreground text-sm">Gestão de Mentorias</p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Configurações
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Dashboard Stats */}
        <DashboardStats
          totalStudents={totalStudents}
          totalSessions={totalSessions}
          completedSessions={completedSessions}
          activeStudents={activeStudents}
        />

        {/* Mentorships Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Minhas Mentorias</h2>
              <p className="text-muted-foreground">Acompanhe o progresso de cada aluno</p>
            </div>
          </div>

          {/* Mentorships Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mentorships.map((mentorship) => (
              <MentorshipCard
                key={mentorship.id}
                studentName={mentorship.studentName}
                totalSessions={mentorship.totalSessions}
                completedSessions={mentorship.completedSessions}
                nextSessionDate={mentorship.nextSessionDate}
                onRegisterSession={() => handleRegisterSession(mentorship.id)}
              />
            ))}
            
            {/* Add New Mentorship Card */}
            <AddMentorshipForm onAddMentorship={handleAddMentorship} />
          </div>
        </div>

        {/* Empty State */}
        {mentorships.length === 0 && (
          <Card className="text-center py-12 bg-gradient-hero border-dashed border-2 border-primary/30">
            <CardContent>
              <GraduationCap className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Nenhuma mentoria ainda
              </h3>
              <p className="text-muted-foreground mb-6">
                Comece adicionando sua primeira mentoria
              </p>
              <AddMentorshipForm onAddMentorship={handleAddMentorship} />
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default Index;

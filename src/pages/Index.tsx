import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MentorshipCard from '@/components/mentorship-card';
import AddMentorshipForm from '@/components/add-mentorship-form';
import DashboardStats from '@/components/dashboard-stats';
import StudentProfileModal from '@/components/student-profile-modal';
import { GraduationCap, Settings, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

interface Mentorship {
  id: string;
  studentName: string;
  email: string;
  phone: string;
  location: string;
  packageName: string;
  packagePrice: string;
  totalSessions: number;
  completedSessions: number;
  startDate: string;
  nextSessionDate?: string;
  notes?: string;
}

const Index = () => {
  const navigate = useNavigate();
  const [mentorships, setMentorships] = useState<Mentorship[]>([
    {
      id: '1',
      studentName: 'Magno Silva',
      email: 'magno.silva@email.com',
      phone: '+55 (11) 99999-9999',
      location: 'São Paulo, SP',
      packageName: 'Mentoria Premium',
      packagePrice: 'R$ 2.400,00',
      totalSessions: 24,
      completedSessions: 1,
      startDate: '10 de Janeiro, 2024',
      nextSessionDate: '15 de Janeiro, 2024',
      notes: 'Aluno dedicado e pontual. Está focado em desenvolvimento full-stack.'
    },
    {
      id: '2',
      studentName: 'Ana Costa',
      email: 'ana.costa@email.com',
      phone: '+55 (21) 88888-8888',
      location: 'Rio de Janeiro, RJ',
      packageName: 'Mentoria Intermediária',
      packagePrice: 'R$ 1.600,00',
      totalSessions: 16,
      completedSessions: 8,
      startDate: '5 de Dezembro, 2023',
      nextSessionDate: '18 de Janeiro, 2024',
      notes: 'Excelente progresso em React e TypeScript. Muito engajada nas sessões.'
    },
    {
      id: '3',
      studentName: 'Carlos Santos',
      email: 'carlos.santos@email.com',
      phone: '+55 (31) 77777-7777',
      location: 'Belo Horizonte, MG',
      packageName: 'Mentoria Básica',
      packagePrice: 'R$ 1.200,00',
      totalSessions: 12,
      completedSessions: 12,
      startDate: '1 de Novembro, 2023',
      notes: 'Mentoria concluída com sucesso! Conseguiu emprego como desenvolvedor jr.'
    }
  ]);

  const [selectedStudent, setSelectedStudent] = useState<Mentorship | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const { toast } = useToast();

  const handleAddMentorship = (studentName: string, totalSessions: number) => {
    const newMentorship: Mentorship = {
      id: Date.now().toString(),
      studentName,
      email: '',
      phone: '',
      location: '',
      packageName: 'Pacote Personalizado',
      packagePrice: 'A definir',
      totalSessions,
      completedSessions: 0,
      startDate: new Date().toLocaleDateString('pt-BR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }),
      nextSessionDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }),
      notes: 'Mentoria recém-criada. Adicione informações do aluno.'
    };

    setMentorships(prev => [...prev, newMentorship]);
  };

  const handleViewProfile = (mentorshipId: string) => {
    const mentorship = mentorships.find(m => m.id === mentorshipId);
    if (mentorship) {
      setSelectedStudent(mentorship);
      setIsProfileModalOpen(true);
    }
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
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigate('/student')}
              >
                <Eye className="h-4 w-4 mr-2" />
                Visão do Aluno
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Configurações
              </Button>
            </div>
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
                onViewProfile={() => handleViewProfile(mentorship.id)}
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

      {/* Student Profile Modal */}
      {selectedStudent && (
        <StudentProfileModal
          isOpen={isProfileModalOpen}
          onClose={() => {
            setIsProfileModalOpen(false);
            setSelectedStudent(null);
          }}
          student={{
            id: selectedStudent.id,
            name: selectedStudent.studentName,
            email: selectedStudent.email,
            phone: selectedStudent.phone,
            location: selectedStudent.location,
            packageName: selectedStudent.packageName,
            packagePrice: selectedStudent.packagePrice,
            totalSessions: selectedStudent.totalSessions,
            completedSessions: selectedStudent.completedSessions,
            startDate: selectedStudent.startDate,
            nextSessionDate: selectedStudent.nextSessionDate,
            notes: selectedStudent.notes
          }}
        />
      )}
    </div>
  );
};

export default Index;

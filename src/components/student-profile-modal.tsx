import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Package, 
  DollarSign, 
  Clock,
  CheckCircle,
  MapPin,
  MessageCircle,
  Edit
} from 'lucide-react';

interface StudentProfileProps {
  isOpen: boolean;
  onClose: () => void;
  student: {
    id: string;
    name: string;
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
  };
}

const StudentProfileModal: React.FC<StudentProfileProps> = ({
  isOpen,
  onClose,
  student
}) => {
  const progressPercentage = (student.completedSessions / student.totalSessions) * 100;
  const remainingSessions = student.totalSessions - student.completedSessions;
  const isCompleted = student.completedSessions >= student.totalSessions;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-3">
            <div className="p-2 bg-gradient-primary rounded-lg">
              <User className="w-6 h-6 text-white" />
            </div>
            Perfil do Aluno
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          {/* Informações Pessoais */}
          <Card className="border-0 shadow-card bg-gradient-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Informações Pessoais
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Nome</p>
                      <p className="font-medium text-foreground">{student.name}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium text-foreground">{student.email}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Telefone</p>
                      <p className="font-medium text-foreground">{student.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Localização</p>
                      <p className="font-medium text-foreground">{student.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pacote de Mentoria */}
          <Card className="border-0 shadow-card bg-gradient-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                Pacote de Mentoria
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{student.packageName}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <DollarSign className="w-4 h-4 text-success" />
                    <span className="text-lg font-medium text-success">{student.packagePrice}</span>
                  </div>
                </div>
                <Badge 
                  variant={isCompleted ? "default" : "secondary"}
                  className={`${
                    isCompleted 
                      ? "bg-success text-success-foreground" 
                      : "bg-primary text-primary-foreground"
                  } px-3 py-1`}
                >
                  {isCompleted ? "Concluído" : "Em Andamento"}
                </Badge>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Data de Início</p>
                    <p className="font-medium text-foreground">{student.startDate}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total de Sessões</p>
                    <p className="font-medium text-foreground">{student.totalSessions} encontros</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Progresso */}
          <Card className="border-0 shadow-card bg-gradient-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                Progresso da Mentoria
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progresso Geral</span>
                  <span className="font-medium">{Math.round(progressPercentage)}%</span>
                </div>
                <Progress value={progressPercentage} className="h-3" />
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-accent rounded-lg">
                  <div className="text-2xl font-bold text-accent-foreground">{student.completedSessions}</div>
                  <div className="text-xs text-accent-foreground/70">Realizadas</div>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary">{remainingSessions}</div>
                  <div className="text-xs text-primary/70">Restantes</div>
                </div>
                <div className="p-3 bg-secondary/20 rounded-lg">
                  <div className="text-2xl font-bold text-secondary">{student.totalSessions}</div>
                  <div className="text-xs text-secondary/70">Total</div>
                </div>
              </div>

              {student.nextSessionDate && !isCompleted && (
                <div className="p-3 bg-gradient-hero rounded-lg border border-primary/20">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Próxima Sessão</p>
                      <p className="text-sm text-muted-foreground">{student.nextSessionDate}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Observações */}
          {student.notes && (
            <Card className="border-0 shadow-card bg-gradient-card">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  Observações
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed">{student.notes}</p>
              </CardContent>
            </Card>
          )}

          {/* Ações */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1">
              <Edit className="w-4 h-4 mr-2" />
              Editar Perfil
            </Button>
            <Button variant="outline" className="flex-1">
              <MessageCircle className="w-4 h-4 mr-2" />
              Adicionar Nota
            </Button>
            <Button 
              onClick={onClose}
              className="flex-1 bg-gradient-primary hover:shadow-elegant transition-all duration-300"
            >
              Fechar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default StudentProfileModal;
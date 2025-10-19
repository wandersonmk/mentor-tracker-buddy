import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, User, Hash } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AddMentorshipFormProps {
  onAddMentorship: (studentName: string, totalSessions: number) => void;
}

const AddMentorshipForm: React.FC<AddMentorshipFormProps> = ({ onAddMentorship }) => {
  const [studentName, setStudentName] = useState('');
  const [totalSessions, setTotalSessions] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!studentName.trim()) {
      toast({
        title: "Erro",
        description: "Nome do aluno é obrigatório",
        variant: "destructive"
      });
      return;
    }

    const sessionsNumber = parseInt(totalSessions);
    if (!sessionsNumber || sessionsNumber <= 0) {
      toast({
        title: "Erro", 
        description: "Número de encontros deve ser maior que zero",
        variant: "destructive"
      });
      return;
    }

    onAddMentorship(studentName.trim(), sessionsNumber);
    setStudentName('');
    setTotalSessions('');
    setIsOpen(false);
    
    toast({
      title: "Sucesso!",
      description: `Mentoria de ${studentName} criada com ${sessionsNumber} encontros`,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Card className="group cursor-pointer hover:shadow-hover transition-all duration-300 bg-gradient-hero border-2 border-dashed border-primary/30 hover:border-primary/50 animate-fade-up">
          <CardContent className="flex flex-col items-center justify-center p-8 text-center min-h-[300px]">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <Plus className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Nova Mentoria</h3>
            <p className="text-muted-foreground">Clique para adicionar um novo aluno</p>
          </CardContent>
        </Card>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Nova Mentoria
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="studentName" className="text-sm font-medium">
              Nome do Aluno
            </Label>
            <Input
              id="studentName"
              type="text"
              placeholder="Ex: João Silva"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="w-full"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="totalSessions" className="text-sm font-medium">
              Total de Encontros
            </Label>
            <Input
              id="totalSessions"
              type="number"
              placeholder="Ex: 24"
              min="1"
              value={totalSessions}
              onChange={(e) => setTotalSessions(e.target.value)}
              className="w-full"
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setIsOpen(false)}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button 
              type="submit"
              className="flex-1 bg-gradient-primary hover:shadow-elegant transition-all duration-300"
            >
              Criar Mentoria
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddMentorshipForm;
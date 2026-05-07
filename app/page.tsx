import { ConfettiEffect } from "@/components/confetti-effect"
import { FloatingHearts } from "@/components/floating-hearts"
import { FloatingBalloons } from "@/components/floating-balloons"
import { SparkleStars } from "@/components/sparkle-stars"
import { BirthdayMessage } from "@/components/birthday-message"

export default function BirthdayPage() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Fundo mural de aniversário */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/birthday-background.png')`,
        }}
      />
      
      {/* Overlay para melhorar legibilidade */}
      <div className="absolute inset-0 bg-background/10" />

      {/* Efeitos visuais */}
      <ConfettiEffect />
      <FloatingHearts />
      <FloatingBalloons />
      <SparkleStars />

      {/* Conteúdo principal */}
      <div className="relative z-20 min-h-screen flex flex-col items-center justify-center py-12">
        <BirthdayMessage />
      </div>

      {/* Decoração no rodapé */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
    </main>
  )
}

"use client"

import { useState, useEffect } from "react"

export function BirthdayMessage() {
  const [isVisible, setIsVisible] = useState(false)
  const [isFlipped, setIsFlipped] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)
  const [isUnlocked, setIsUnlocked] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const handleStampClick = () => {
    if (isUnlocked) {
      setIsFlipped(!isFlipped)
    } else {
      setShowPasswordModal(true)
      setPassword("")
      setError(false)
    }
  }

  const handlePasswordSubmit = () => {
    if (password.toUpperCase() === "OSDDQTCFI") {
      setShowPasswordModal(false)
      setIsFlipped(true)
      setIsUnlocked(true)
    } else {
      setError(true)
    }
  }

  const renderStampButton = (title = "Clique aqui!") => (
    <button
      onClick={handleStampClick}
      className="absolute -top-6 -right-6 z-20 w-20 h-20 md:w-24 md:h-24 cursor-pointer hover:scale-110 transition-transform duration-300 hover:rotate-6"
      title={title}
    >
      <div
        className="w-full h-full rounded-full relative"
        style={{
          background: "radial-gradient(ellipse at 30% 30%, #e53e3e 0%, #c53030 30%, #9b2c2c 60%, #742a2a 100%)",
          boxShadow: "0 4px 15px rgba(0,0,0,0.4), inset 0 2px 10px rgba(255,255,255,0.2), inset 0 -5px 15px rgba(0,0,0,0.3)",
        }}
      >
        <div
          className="absolute inset-1 rounded-full"
          style={{
            border: "2px solid rgba(0,0,0,0.15)",
          }}
        />
        <div
          className="absolute inset-3 rounded-full"
          style={{
            border: "1px solid rgba(0,0,0,0.1)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="text-3xl md:text-4xl font-serif font-bold"
            style={{
              color: "#742a2a",
              textShadow: "1px 1px 0 rgba(255,255,255,0.2), -1px -1px 0 rgba(0,0,0,0.2)",
            }}
          >
            S
          </span>
        </div>
        <div
          className="absolute inset-0 rounded-full opacity-30"
          style={{
            background: "radial-gradient(circle at 70% 70%, transparent 50%, rgba(0,0,0,0.2) 100%)",
          }}
        />
      </div>
    </button>
  )

  return (
    <div
      className={`text-center px-6 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {/* Container da carta com perspectiva para o flip */}
      <div 
        className="max-w-2xl mx-auto relative"
        style={{
          perspective: "1000px",
        }}
      >
        <div
          className="relative transition-transform duration-1000"
          style={{
            transformStyle: "preserve-3d",
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
            willChange: "transform",
          }}
        >
          {/* Frente da carta */}
          <div 
            className="bg-amber-50 p-8 md:p-12 text-left relative"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(0deg)",
              backgroundImage: `
                repeating-linear-gradient(
                  transparent,
                  transparent 31px,
                  rgba(200, 180, 160, 0.3) 31px,
                  rgba(200, 180, 160, 0.3) 32px
                )
              `,
              backgroundPosition: "0 20px",
              boxShadow: "0 10px 20px rgba(0,0,0,0.15), inset 0 0 50px rgba(0,0,0,0.05)"
            }}
          >
            {/* Carimbo de cera no canto superior direito */}
            <button
              onClick={handleStampClick}
              className="absolute -top-6 -right-6 z-20 w-20 h-20 md:w-24 md:h-24 cursor-pointer hover:scale-110 transition-transform duration-300 hover:rotate-6"
              title="Clique aqui!"
            >
              <div 
                className="w-full h-full rounded-full relative"
                style={{
                  background: "radial-gradient(ellipse at 30% 30%, #e53e3e 0%, #c53030 30%, #9b2c2c 60%, #742a2a 100%)",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.4), inset 0 2px 10px rgba(255,255,255,0.2), inset 0 -5px 15px rgba(0,0,0,0.3)",
                }}
              >
                {/* Borda externa do selo */}
                <div 
                  className="absolute inset-1 rounded-full"
                  style={{
                    border: "2px solid rgba(0,0,0,0.15)",
                  }}
                />
                {/* Borda interna decorativa */}
                <div 
                  className="absolute inset-3 rounded-full"
                  style={{
                    border: "1px solid rgba(0,0,0,0.1)",
                  }}
                />
                {/* Letra S estilizada */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span 
                    className="text-3xl md:text-4xl font-serif font-bold"
                    style={{
                      color: "#742a2a",
                      textShadow: "1px 1px 0 rgba(255,255,255,0.2), -1px -1px 0 rgba(0,0,0,0.2)",
                    }}
                  >
                    S
                  </span>
                </div>
                {/* Efeito de textura/imperfeição */}
                <div 
                  className="absolute inset-0 rounded-full opacity-30"
                  style={{
                    background: "radial-gradient(circle at 70% 70%, transparent 50%, rgba(0,0,0,0.2) 100%)",
                  }}
                />
              </div>
            </button>

            {/* Margem vermelha da carta */}
            <div className="absolute left-8 md:left-10 top-0 bottom-0 w-px bg-rose-300/60" />
            
            {/* Conteúdo da carta */}
            <div className="pl-4 md:pl-6 font-serif">
              <p className="text-base md:text-lg leading-8 text-stone-700 mb-6">
                Oi, meu bem! Como você está? Espero que esteja muito bem. Até porque hoje é o seu dia!!!!! 
                O dia em que você completa 21 anos e o dia em que nasceu uma pessoa incrível, talentosa, 
                inteligente, super adorável e muito especial para mim.
              </p>
              
              <p className="text-base md:text-lg leading-8 text-stone-700 mb-6">
                Eu desejo saúde, prosperidade, juízo, alegria e tudo de bom para você!!! 
                Espero que você consiga conquistar todos os seus sonhos e metas. 
                Espero também que você consiga evoluir cada vez mais, para continuar sendo essa pessoa 
                <span className="text-rose-600 font-bold uppercase"> incrível que você é!!!</span>
              </p>

              <p className="text-base md:text-lg leading-8 text-stone-700 mb-8">
                Feliz aniversário, Sabrinaaaa!!! Ou melhor… 
                <span className="text-rose-600 font-semibold">minha Sabrina!!!!</span>
              </p>
              
              <p className="text-xl md:text-2xl text-rose-600 font-bold italic text-right">
                {"Eu te amo, meu bem <3"}
              </p>
            </div>
          
            {/* Efeito de papel dobrado no canto */}
            <div 
              className="absolute bottom-0 right-0 w-12 h-12"
              style={{
                background: "linear-gradient(135deg, transparent 50%, rgba(200,180,150,0.4) 50%)",
              }}
            />
          </div>

          {/* Verso da carta (mensagem especial) */}
          <div 
            className="bg-amber-50 text-left absolute inset-0"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              backgroundImage: `
                repeating-linear-gradient(
                  transparent,
                  transparent 31px,
                  rgba(200, 180, 160, 0.3) 31px,
                  rgba(200, 180, 160, 0.3) 32px
                )
              `,
              backgroundPosition: "0 20px",
              boxShadow: "0 10px 20px rgba(0,0,0,0.15), inset 0 0 50px rgba(0,0,0,0.05)"
            }}
          >
            {renderStampButton("Virar carta")}

            {/* Margem vermelha */}
            <div className="absolute right-8 md:right-10 top-0 bottom-0 w-px bg-rose-300/60 pointer-events-none" />
            
            {/* Conteúdo do verso */}
            <div className="birthday-letter-scrollbar relative z-10 h-full overflow-y-auto p-6 pr-9 md:p-10 md:pr-12">
              <div className="pr-2 md:pr-4 font-serif">
              <h2 className="text-xl md:text-2xl text-rose-600 font-bold mb-6 text-center italic">
                Os dias depois que te conheci foram incríveis
              </h2>
              
              <p className="text-sm md:text-base leading-7 text-stone-700 mb-4">
                Quem diria que uma partida de Valorant poderia mudar completamente a minha vida... Te conhecer foi uma experiência incrível, repleta de felicidade, e eu agradeço muito por isso ter acontecido. Acho que nunca conheci uma pessoa tão única quanto você.
              </p>
              
              <p className="text-sm md:text-base leading-7 text-stone-700 mb-4">
                Sempre que estou com você, fazendo qualquer coisa, você consegue deixar tudo mais leve e alegre!!! Você é super compreensível e amorosa com todos, e eu <span className="text-rose-600 font-bold">AMO MUITO ISSO EM VOCÊ.</span>
              </p>
              
              <p className="text-sm md:text-base leading-7 text-stone-700 mb-4">
                Depois que você entrou na minha vida e eu fiquei completamente apaixonado por você, senti uma alegria inexplicável e uma vontade imensa de viver e compartilhar cada momento, por menor que seja, ao seu lado.
              </p>
              
              <p className="text-sm md:text-base leading-7 text-stone-700 mb-4">
                No tempo em que te conheci, eu definitivamente passei a te considerar um exemplo a ser seguido, e tenho muito orgulho em dizer que tenho você na minha vida!!!
              </p>
              
              <p className="text-sm md:text-base leading-7 text-stone-700 mb-4">
                Você não é famosa, mas eu gostaria que o mundo todo te conhecesse para ver o quanto você é <span className="text-rose-600 font-bold">INCRÍVEL, MEU BEM.</span> <span className="text-rose-600 font-bold uppercase">MAS NADA DEMAIS TAMBÉM, PORQUE VOCÊ É SÓ MINHA!!!!!</span>
              </p>
              
              <p className="text-sm md:text-base leading-7 text-stone-700">
                Muito obrigado por tudo o que você já me fez sentir por você e cada momento que a gente viveu juntinhos, Sabrina. O que eu mais desejo agora é poder olhar nos seus olhos e te abraçar, sentir o seu cheiro, te beijar inteira e viver minha vida com você!
              </p>
            </div>

          </div>
        </div>
      </div>
      </div>

      {/* Modal de senha */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 md:p-8 max-w-sm w-full shadow-2xl">
            <div 
              className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
              style={{
                background: "radial-gradient(ellipse at 30% 30%, #e53e3e 0%, #c53030 30%, #9b2c2c 60%, #742a2a 100%)",
                boxShadow: "0 4px 10px rgba(0,0,0,0.3), inset 0 2px 8px rgba(255,255,255,0.2), inset 0 -4px 10px rgba(0,0,0,0.3)",
              }}
            >
              <span 
                className="text-2xl font-serif font-bold"
                style={{
                  color: "#742a2a",
                  textShadow: "1px 1px 0 rgba(255,255,255,0.2)",
                }}
              >
                S
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-stone-800 mb-2 text-center">
              Qual é a senha?
            </h3>
            <p className="text-stone-500 text-sm mb-4 text-center">
              Digite a senha secreta para revelar uma mensagem especial
            </p>
            
            <input
              type="text"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError(false)
              }}
              onKeyDown={(e) => e.key === "Enter" && handlePasswordSubmit()}
              placeholder="Digite a senha..."
              className={`w-full px-4 py-3 border-2 rounded-lg text-center text-lg font-mono uppercase tracking-widest mb-4 outline-none transition-colors ${
                error ? "border-red-500 bg-red-50" : "border-rose-200 focus:border-rose-500"
              }`}
              autoFocus
            />
            
            {error && (
              <p className="text-red-500 text-sm mb-4 text-center">
                Senha incorreta. Tente novamente!
              </p>
            )}
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowPasswordModal(false)}
                className="flex-1 px-4 py-2 border-2 border-stone-300 rounded-lg text-stone-600 hover:bg-stone-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handlePasswordSubmit}
                className="flex-1 px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-colors font-medium"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

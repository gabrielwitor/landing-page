import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Event as EventIcon,
  Code as CodeIcon,
  Chat as ChatIcon,
  AutoFixHigh as AutoFixIcon,
  BugReport as BugIcon,
  Schedule as ScheduleIcon,
  PlayArrow as PlayIcon,
  Build as BuildIcon
} from "@mui/icons-material"
import Link from "next/link"

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <section className="px-6 py-8 bg-white dark:bg-slate-800 shadow-sm h-96 flex items-center justify-center">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-blue-100 dark:bg-blue-900 rounded-full">
              <EventIcon className="w-16 h-16 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Sobre o Evento
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Uma jornada completa para dominar o Cursor IDE e transformar sua experiência de desenvolvimento
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <CodeIcon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                  O que é o Cursor IDE?
                </h2>
              </div>
              <p className="text-lg text-slate-700 dark:text-slate-300 mb-6">
                O Cursor IDE é um editor de código revolucionário que combina a familiaridade do VS Code 
                com o poder da inteligência artificial. Ele entende seu código, sugere melhorias e 
                acelera seu desenvolvimento de forma inteligente.
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-300 mb-8">
                Neste evento, você aprenderá como aproveitar ao máximo essas funcionalidades para 
                se tornar um desenvolvedor mais produtivo e eficiente.
              </p>
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link href="/about">Inscreva-se</Link>
              </Button>
            </div>
            <div>
              <Card className="border-0 shadow-xl dark:bg-slate-700 dark:border-slate-600">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-900 dark:text-white">Principais Recursos</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <ChatIcon className="w-6 h-6 text-blue-500 dark:text-blue-400 mt-1" />
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white">Chat com IA</h4>
                      <p className="text-slate-600 dark:text-slate-300">Converse com o assistente sobre seu código</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <AutoFixIcon className="w-6 h-6 text-green-500 dark:text-green-400 mt-1" />
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white">Autocompletar Inteligente</h4>
                      <p className="text-slate-600 dark:text-slate-300">Sugestões contextuais baseadas em IA</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <BuildIcon className="w-6 h-6 text-purple-500 dark:text-purple-400 mt-1" />
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white">Refatoração Automática</h4>
                      <p className="text-slate-600 dark:text-slate-300">Melhore seu código com sugestões inteligentes</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <BugIcon className="w-6 h-6 text-orange-500 dark:text-orange-400 mt-1" />
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white">Debugging Inteligente</h4>
                      <p className="text-slate-600 dark:text-slate-300">Encontre e corrija bugs mais rapidamente</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Event Schedule */}
      <section className="px-6 py-8 bg-white dark:bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <ScheduleIcon className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Programação do Evento
            </h2>
          </div>
          <div className="space-y-8">
            <Card className="border-0 shadow-lg dark:bg-slate-700 dark:border-slate-600">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <PlayIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  <CardTitle className="text-xl text-slate-900 dark:text-white">Sessão 1: Introdução ao Cursor IDE</CardTitle>
                </div>
                <CardDescription className="text-slate-600 dark:text-slate-300">Duração: 45 minutos</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 dark:text-slate-300">
                  Visão geral da ferramenta, instalação, configuração inicial e primeiros passos.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg dark:bg-slate-700 dark:border-slate-600">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <AutoFixIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
                  <CardTitle className="text-xl text-slate-900 dark:text-white">Sessão 2: Funcionalidades de IA</CardTitle>
                </div>
                <CardDescription className="text-slate-600 dark:text-slate-300">Duração: 60 minutos</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 dark:text-slate-300">
                  Como usar o chat com IA, autocompletar inteligente e refatoração automática.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg dark:bg-slate-700 dark:border-slate-600">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <BuildIcon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  <CardTitle className="text-xl text-slate-900 dark:text-white">Sessão 3: Hands-on Workshop</CardTitle>
                </div>
                <CardDescription className="text-slate-600 dark:text-slate-300">Duração: 90 minutos</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 dark:text-slate-300">
                  Exercícios práticos para consolidar o aprendizado e resolver problemas reais.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="border-0 shadow-xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900 dark:to-indigo-900 dark:border-slate-600">
            <CardHeader>
              <CardTitle className="text-3xl text-slate-900 dark:text-white mb-4">
                Pronto para começar?
              </CardTitle>
              <CardDescription className="text-lg text-slate-700 dark:text-slate-300">
                Inscreva-se agora e garanta sua vaga neste evento exclusivo
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-8">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-lg px-8 py-6">
                  <Link href="/about">Inscrever-se</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
                  <Link href="/">Voltar ao Início</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}

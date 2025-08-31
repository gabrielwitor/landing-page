import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  SmartToy as AIIcon,
  Speed as SpeedIcon,
  IntegrationInstructions as IntegrationIcon,
  School as SchoolIcon,
  Group as GroupIcon,
  RocketLaunch as RocketIcon
} from "@mui/icons-material"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Hero Section */}
      <section className="px-6 py-8 text-center h-96 flex items-center justify-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-blue-100 dark:bg-blue-900 rounded-full">
              <AIIcon className="w-16 h-16 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6">
            Cursor IDE
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
            Descubra o poder da programação com IA assistiva
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8 py-6">
              <Link href="/about">Saiba Mais</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
              <Link href="/about">Inscrever-se</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-8 bg-white dark:bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 dark:text-white mb-16">
            Por que escolher o Cursor IDE?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow dark:bg-slate-700 dark:border-slate-600">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <AIIcon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                  <CardTitle className="text-xl text-slate-900 dark:text-white">IA Inteligente</CardTitle>
                </div>
                <CardDescription className="text-slate-600 dark:text-slate-300">
                  Assistente de código baseado em GPT-4 para desenvolvimento mais eficiente
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow dark:bg-slate-700 dark:border-slate-600">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <SpeedIcon className="w-8 h-8 text-green-600 dark:text-green-400" />
                  <CardTitle className="text-xl text-slate-900 dark:text-white">Produtividade</CardTitle>
                </div>
                <CardDescription className="text-slate-600 dark:text-slate-300">
                  Acelere seu desenvolvimento com autocompletar inteligente e refatoração automática
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow dark:bg-slate-700 dark:border-slate-600">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <IntegrationIcon className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                  <CardTitle className="text-xl text-slate-900 dark:text-white">Integração Perfeita</CardTitle>
                </div>
                <CardDescription className="text-slate-600 dark:text-slate-300">
                  Baseado no VS Code com todas as extensões e funcionalidades que você já conhece
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Event Details */}
      <section className="px-6 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="border-0 shadow-xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900 dark:to-indigo-900 dark:border-slate-600">
            <CardHeader>
              <div className="flex justify-center mb-4">
                <SchoolIcon className="w-12 h-12 text-blue-600 dark:text-blue-400" />
              </div>
              <CardTitle className="text-3xl text-slate-900 dark:text-white mb-4">
                Evento de Aprendizado
              </CardTitle>
              <CardDescription className="text-lg text-slate-700 dark:text-slate-300">
                Aprenda a dominar o Cursor IDE em um workshop prático e interativo
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-8">
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">O que você vai aprender:</h3>
                  <ul className="text-slate-700 dark:text-slate-300 space-y-2">
                    <li>• Configuração e personalização</li>
                    <li>• Comandos de IA para desenvolvimento</li>
                    <li>• Integração com Git e ferramentas</li>
                    <li>• Dicas e truques avançados</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Para quem é:</h3>
                  <ul className="text-slate-700 dark:text-slate-300 space-y-2">
                    <li>• Desenvolvedores iniciantes</li>
                    <li>• Programadores experientes</li>
                    <li>• Estudantes de tecnologia</li>
                    <li>• Qualquer pessoa interessada em IA</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-8 bg-slate-900 dark:bg-slate-950 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <RocketIcon className="w-16 h-16 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para revolucionar sua experiência de desenvolvimento?
          </h2>
          <p className="text-xl text-slate-300 dark:text-slate-200 mb-8">
            Junte-se a nós e descubra como o Cursor IDE pode transformar sua forma de programar
          </p>
          <Button asChild size="lg" className="text-lg px-8 py-6 bg-white text-slate-900 hover:bg-slate-100 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-slate-100">
            <Link href="/about">Inscreva-se Agora</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

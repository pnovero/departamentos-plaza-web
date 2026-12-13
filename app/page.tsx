import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  MapPin,
  Star,
  Shield,
  Wifi,
  Car,
  Coffee,
  Tv,
  Phone,
  Clock,
  ExternalLink,
  Quote,
  Menu,
  MessageCircle,
  Shirt,
  AirVent,
  Thermometer,
  KeyRound,
  Bed,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { site, faqs } from "@/lib/site"

export default function DepartamentosPlazaLanding() {
  // WhatsApp message and number
  const whatsappNumber = site.whatsappNumber
  const whatsappMessage = encodeURIComponent("Hola Mónica, me gustaría hacer una consulta por un departamento")
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  const galleryImages = [
    { src: "/images/Frente.jpeg", alt: "Fachada del edificio Departamentos Plaza", label: "Frente" },
    { src: "/images/A-Habitacion.jpg", alt: "Habitación - Departamento A", label: "Dpto A" },
    { src: "/images/A-Comedor.jpg", alt: "Sala de estar y comedor - Departamento A", label: "Dpto A" },
    { src: "/images/A-cocina.jpg", alt: "Comedor y sala de estar - Departamento A", label: "Dpto A" },
    { src: "/images/A-bano.jpg", alt: "Baño completo - Departamento A", label: "Dpto A" },
    { src: "/images/B-Comedor.jpg", alt: "Comedor y sala de estar - Departamento B", label: "Dpto B" },
    { src: "/images/B-Habitacion.jpeg",alt: "Habitación con varias camas individuales - Departamento B",label: "Dpto B",},
    { src: "/images/B- baño.jpg", alt: "Baño completo - Departamento B", label: "Dpto B" },
    { src: "/images/C-cocina.jpeg", alt: "Cocina equipada - Departamento C", label: "Dpto C" },
    { src: "/images/C-Habitacion.jpg",alt: "Habitación con camas individuales - Departamento C",label: "Dpto C",},
    { src: "/images/C-bano.jpeg", alt: "Baño completo - Departamento C", label: "Dpto C" },
  ]

  // Main component
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <Link href="/" className="flex items-center justify-center gap-3">
          <Image
            src="/images/Logo sin letras sin fondo.png"
            alt="Departamentos Plaza"
            width={90} 
            height={90} 
            className="h-16 w-auto" // Adjusted Tailwind classes for visual size
          />
          <div className="flex flex-col">
            <span className="font-bold text-sm sm:text-base md:text-xl">Departamentos Plaza</span>
            <span className="text-[10px] sm:text-xs text-muted-foreground">Santo Tomé - Santa Fe</span>
        </div>
        </Link>
        <nav className="ml-auto hidden md:flex gap-4 sm:gap-6">
          <Link href="#galeria" className="text-sm font-medium hover:text-primary transition-colors">
            Galería
          </Link>
          <Link href="#ubicacion" className="text-sm font-medium hover:text-primary transition-colors">
            Ubicación
          </Link>
          <Link href="#servicios" className="text-sm font-medium hover:text-primary transition-colors">
            Servicios
          </Link>
          <Link href="#opiniones" className="text-sm font-medium hover:text-primary transition-colors">
            Opiniones
          </Link>
          <Link href="#preguntas" className="text-sm font-medium hover:text-primary transition-colors">
            Preguntas
          </Link>
          <Link href="#reservas" className="text-sm font-medium hover:text-primary transition-colors">
            Reservas
          </Link>
          <Link href="#contacto" className="text-sm font-medium hover:text-primary transition-colors">
            Contacto
          </Link>
        </nav>
        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden ml-auto">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="flex flex-col gap-6 py-6">
              <Link href="#galeria" className="text-lg font-medium hover:text-primary transition-colors">
                Galería
              </Link>
              <Link href="#ubicacion" className="text-lg font-medium hover:text-primary transition-colors">
                Ubicación
              </Link>
              <Link href="#servicios" className="text-lg font-medium hover:text-primary transition-colors">
                Servicios
              </Link>
              <Link href="#opiniones" className="text-lg font-medium hover:text-primary transition-colors">
                Opiniones
              </Link>
              <Link href="#preguntas" className="text-lg font-medium hover:text-primary transition-colors">
                Preguntas
              </Link>
              <Link href="#reservas" className="text-lg font-medium hover:text-primary transition-colors">
                Reservas
              </Link>
              <Link href="#contacto" className="text-lg font-medium hover:text-primary transition-colors">
                Contacto
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </header>

      <main className="flex-1">
         {/* Photo Gallery Section */}
        <section id="galeria" className="w-full py-10 md:py-20 lg:py-30">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
                Nuestros Departamentos
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Espacios cómodos y modernos, completamente equipados para tu estadía.
              </p>
            </div>

            <div className="flex overflow-x-auto whitespace-nowrap gap-6 pb-4 scrollbar-hide">
              {galleryImages.map((image, index) => (
                <Card
                  key={index}
                  className="flex-shrink-0 w-[calc(100%-24px)] sm:w-[calc(50%-12px)] md:w-[calc(33.33%-16px)] lg:w-[calc(33.33%-16px)] overflow-hidden"
                >
                  <div className="relative">
                    <Image
                      src={image.src || "/placeholder.svg"}
                      alt={image.alt}
                      width={400}
                      height={300}
                      className="w-full h-64 object-cover"
                    />
                    <Badge className="absolute top-4 left-4">{image.label}</Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-br from-orange-50 via-background to-amber-50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <Badge variant="secondary" className="mb-4">
                  Excelentes reseñas en Booking.com y Airbnb
                </Badge>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Departamentos Plaza
                  <span className="block text-xl font-semibold text-muted-foreground mt-3 sm:text-2xl md:text-3xl">
                    Alquiler temporario en Santo Tomé
                  </span>
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Alojamiento temporal en el corazón de Santo Tomé, Santa Fe. Departamentos completamente equipados para
                  estadías cortas y largas.
                </p>
                <p className="text-lg font-medium text-primary">Santo Tomé - Santa Fe - Argentina</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Button size="lg" className="gap-2" asChild>
                  <Link
                    href={site.bookingUrl}
                    target="_blank"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Ver en Booking.com
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="gap-2 bg-transparent" asChild>
                  <Link
                    href={site.airbnbUrl}
                    target="_blank"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Ver en Airbnb
                  </Link>
                </Button>
              </div>
              <div className="flex items-center gap-4 mt-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">Excelente ubicación</span>
                </div>
                <Separator orientation="vertical" className="h-4" />
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4" />
                  <span className="text-sm">Anfitrión verificado</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Apartment Details Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">Nuestras Unidades</h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Contamos con tres departamentos, cada uno con una configuración de camas única para adaptarse a tus
                necesidades.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {/* Departamento A */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bed className="w-6 h-6 text-primary" />
                    Departamento A
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-muted-foreground list-disc pl-5 space-y-1">
                    <li>1 cama de dos plazas y 2 camas de una plaza.</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Departamento B */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bed className="w-6 h-6 text-primary" />
                    Departamento B
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-muted-foreground list-disc pl-5 space-y-1">
                    <li>5 camas de una plaza (opción a 1 cama de dos plazas y 3 de una plaza).</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Departamento C */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bed className="w-6 h-6 text-primary" />
                    Departamento C (monoambiente)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-muted-foreground list-disc pl-5 space-y-1">
                   <li>2 camas de una plaza.</li>
                   <li>Kitchenette con heladera, anafe eléctrico, microondas y pava eléctrica</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicios" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">Servicios Incluidos</h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Todos nuestros departamentos cuentan con servicios completos para garantizar tu comodidad.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Wifi className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">WiFi Gratuito</h3>
                <p className="text-sm text-muted-foreground">Internet de alta velocidad en todos los departamentos</p>
              </div>

              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Coffee className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Cocina Completa</h3>
                <p className="text-sm text-muted-foreground">Cocina equipada con todos los electrodomésticos</p>
              </div>

              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Tv className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Televisión</h3>
                <p className="text-sm text-muted-foreground">Televisión disponible en todos los departamentos</p>
              </div>

              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Car className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Estacionamiento</h3>
                <p className="text-sm text-muted-foreground">
                  Sujeto a disponibilidad con reserva previa. Pago aparte.
                </p>
              </div>

              {/* New Services */}
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shirt className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Ropa de Cama</h3>
                <p className="text-sm text-muted-foreground">Incluye sábanas, frazadas y toallas</p>
              </div>

              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <AirVent className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Aire Acondicionado</h3>
                <p className="text-sm text-muted-foreground">Unidad de aire frío/calor en cada ambiente</p>
              </div>

              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Thermometer className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Calefacción</h3>
                <p className="text-sm text-muted-foreground">Sistema de calefacción para el invierno</p>
              </div>

              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <KeyRound className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Self Check-in</h3>
                <p className="text-sm text-muted-foreground">Acceso autónomo y flexible</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="opiniones" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
                Opiniones de Nuestros Huéspedes
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Lo que dicen quienes ya se hospedaron con nosotros.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
              {/* Testimonial 1 */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Quote className="w-8 h-8 text-primary/20 flex-shrink-0 mt-1" />
                    <div className="space-y-4">
                      <p className="text-muted-foreground italic">
                        "Todo increíble. Excelente atención en todo momento. El lugar súper cómodo, limpio y con todo lo
                        necesario y más. Super recomendable! La ubicación también es espectacular"
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <div className="text-sm">
                          <p className="font-semibold">Lautaro</p>
                          <p className="text-muted-foreground">Argentina</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Testimonial 2 */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Quote className="w-8 h-8 text-primary/20 flex-shrink-0 mt-1" />
                    <div className="space-y-4">
                      <p className="text-muted-foreground italic">
                        "¡¡¡Lugar de paso de motociclistas!!! Muy práctico!!! Practicidad para llegar y salir.
                        Departamento impecable. Estacionamiento enorme y muy seguro. Apartamento enorme. Muy genial. Lo
                        recomiendo encarecidamente."
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <div className="text-sm">
                          <p className="font-semibold">Margareth</p>
                          <p className="text-muted-foreground">Brasil</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section id="ubicacion" className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Ubicación Privilegiada
                  </h2>
                  <p className="text-muted-foreground md:text-xl">
                    Ubicados en el centro de Santo Tomé, con fácil acceso a comercios, servicios y principales
                    atracciones de la ciudad.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>{site.address.display}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <span>Cerca de comercios y servicios</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Car className="w-5 h-5 text-primary" />
                    <span>Fácil acceso desde rutas principales</span>
                  </div>
                </div>

                <Button className="gap-2" asChild>
                  <Link
                    href={site.mapsUrl}
                    target="_blank"
                  >
                    <MapPin className="w-4 h-4" />
                    Ver en Google Maps
                  </Link>
                </Button>
              </div>

              <div className="relative">
                <iframe
                  src={site.mapsEmbedUrl}
                  title={`Mapa: ${site.address.display}`}
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="preguntas" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">Preguntas Frecuentes</h2>
            </div>

            <div className="max-w-3xl mx-auto divide-y border rounded-lg">
              {faqs.map((faq) => (
                <details key={faq.q} className="group p-4">
                  <summary className="cursor-pointer font-semibold list-none flex justify-between gap-4">
                    <h3>{faq.q}</h3>
                    <span className="text-primary group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-3 text-muted-foreground">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Booking CTA Section */}
        <section id="reservas" className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">¿Listo para Reservar?</h2>
                <p className="mx-auto max-w-[600px] text-primary-foreground/80 md:text-xl">
                  Reserva directamente para obtener las mejores tarifas y confirmación instantánea.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Button size="lg" variant="secondary" className="gap-2" asChild>
                  <Link
                    href={site.bookingUrl}
                    target="_blank"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Ver en Booking.com
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  asChild
                >
                  <Link
                    href={site.airbnbUrl}
                    target="_blank"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Ver en Airbnb
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-2 bg-green-500 text-white hover:bg-green-600"
                  asChild
                >
                  <Link href={whatsappLink} target="_blank">
                    <MessageCircle className="w-4 h-4" />
                    Reserva Directa (WhatsApp)
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section - Only Contact Info */}
        <section id="contacto" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">Contactanos</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
                ¿Tenés preguntas sobre nuestros departamentos? Estamos aquí para ayudarte.
              </p>
            </div>

            <div className="max-w-xs mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Información de Contacto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <a href={`tel:${site.phone}`} className="text-lg hover:underline">
                      {site.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <address className="text-lg not-italic">{site.address.display}</address>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* WhatsApp Floating Button */}
      <Link
        href={whatsappLink}
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors flex items-center gap-2 z-50"
        aria-label="Iniciar conversación por WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline">WhatsApp</span>
      </Link>

      {/* Footer */}
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Departamentos Plaza. Todos los derechos reservados.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Términos de Servicio
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Política de Privacidad
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Política de Cancelación
          </Link>
        </nav>
      </footer>
    </div>
  )
}

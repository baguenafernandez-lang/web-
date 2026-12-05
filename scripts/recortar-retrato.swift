// Quita el fondo de una foto con los recortes de macOS (Vision), en local.
// Uso: swift scripts/recortar-retrato.swift entrada.png salida.png
// Necesita macOS 14 o posterior. No envía la foto a ningún servicio.
//
// Combina dos máscaras y se queda con lo que ambas consideran persona:
//  1) recorte de sujetos (VNGenerateForegroundInstanceMaskRequest): bordes limpios en objetos (cámara, correa)
//  2) segmentación de personas en calidad máxima (VNGeneratePersonSegmentationRequest): mejor en pelo y piel
// El afinado del borde (quitar el halo del fondo) lo hace después `npm run imagenes`.
import Foundation
import Vision
import CoreImage
import CoreImage.CIFilterBuiltins
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count == 3 else { print("Uso: recortar-retrato.swift entrada salida.png"); exit(1) }
let entrada = URL(fileURLWithPath: args[1]), salida = URL(fileURLWithPath: args[2])
guard let foto = CIImage(contentsOf: entrada, options: [.applyOrientationProperty: true]) else { print("No puedo leer la foto"); exit(1) }
let extent = foto.extent
let manejador = VNImageRequestHandler(ciImage: foto)

// 1) Sujeto
let sujeto = VNGenerateForegroundInstanceMaskRequest()
// 2) Persona, calidad máxima
let persona = VNGeneratePersonSegmentationRequest()
persona.qualityLevel = .accurate
persona.outputPixelFormat = kCVPixelFormatType_OneComponent8
try manejador.perform([sujeto, persona])

guard let rSujeto = sujeto.results?.first else { print("No he encontrado ningún sujeto"); exit(1) }
let mSujetoBuf = try rSujeto.generateScaledMaskForImage(forInstances: rSujeto.allInstances, from: manejador)
var mascara = CIImage(cvPixelBuffer: mSujetoBuf)
mascara = mascara.transformed(by: CGAffineTransform(scaleX: extent.width / mascara.extent.width, y: extent.height / mascara.extent.height))

if let mPersonaBuf = persona.results?.first?.pixelBuffer {
  var mPersona = CIImage(cvPixelBuffer: mPersonaBuf)
  mPersona = mPersona.transformed(by: CGAffineTransform(scaleX: extent.width / mPersona.extent.width, y: extent.height / mPersona.extent.height))
  // Persona algo dilatada (2 px) para no comerse la cámara ni la correa que sujeta; luego mínimo de ambas
  let dilatada = mPersona.applyingFilter("CIMorphologyMaximum", parameters: ["inputRadius": 2]).cropped(to: extent)
  let minimo = CIFilter.minimumCompositing()
  minimo.inputImage = mascara
  minimo.backgroundImage = dilatada
  mascara = minimo.outputImage!.cropped(to: extent)
  print("Máscaras combinadas: sujeto ∩ persona")
} else {
  print("Sin segmentación de persona: uso solo el recorte de sujeto")
}

let mezcla = CIFilter.blendWithMask()
mezcla.inputImage = foto
mezcla.backgroundImage = CIImage(color: .clear).cropped(to: extent)
mezcla.maskImage = mascara
let recorte = mezcla.outputImage!.cropped(to: extent)

let ctx = CIContext()
guard let cg = ctx.createCGImage(recorte, from: extent, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!) else { exit(1) }
let dest = CGImageDestinationCreateWithURL(salida as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, cg, nil)
CGImageDestinationFinalize(dest)
print("Listo: \(cg.width)×\(cg.height)")

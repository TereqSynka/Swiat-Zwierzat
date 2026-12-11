import golden from '../assets/GOLDEN.jpg'
import owcz from '../assets/owcz.jpg'
import beagle from '../assets/beagle.jpg'
import kotbryt from '../assets/kotbryt.jpg'
import images from '../assets/images.jpg'
import syry from '../assets/syry.webp'
import nor from '../assets/nor.jpg'
import zolw from '../assets/zolw.jpg'
import papuzka from '../assets/papuzka.jpg'

export const categories = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'dog', label: 'Psy' },
  { id: 'cat', label: 'Koty' },
  { id: 'hamster', label: 'Chomiki' },
  { id: 'turtle', label: 'Żółwie' },
  { id: 'bird', label: 'Ptaki' },
]

export const animals = [
  { id: 1, category: 'dog', badge: 'Pies', name: 'Golden Retriever', image: golden,
    traits: 'Przyjacielski, inteligentny, cierpliwy',
    weight: 'Psów: 30-34 kg | Suk: 25-30 kg', height: 'Psów: 56-61 cm | Suk: 51-56 cm' },
  { id: 2, category: 'dog', badge: 'Pies', name: 'Owczarek Niemiecki', image: owcz,
    traits: 'Lojalny, odważny, silny instynkt obronny',
    weight: 'Psów: 30-40 kg | Suk: 22-32 kg', height: 'Psów: 60-65 cm | Suk: 55-60 cm' },
  { id: 3, category: 'dog', badge: 'Pies', name: 'Beagle', image: beagle,
    traits: 'Wesoły, energiczny, towarzyski', weight: '9-11 kg', height: '33-40 cm' },
  { id: 4, category: 'cat', badge: 'Kot', name: 'Kot Brytyjski Krótkowłosy', image: kotbryt,
    traits: 'Spokojny, zrównoważony i niezależny',
    weight: 'Kocurów: 5-8 kg | Kotek: 3,5-5,5 kg', height: '30-35 cm' },
  { id: 5, category: 'cat', badge: 'Kot', name: 'Maine Coon', image: images,
    traits: 'Przyjacielski, towarzyski, inteligentny',
    weight: 'Kocurów: 6-10 kg | Kotek: 4-6 kg', height: '25-41 cm' },
  { id: 6, category: 'hamster', badge: 'Chomik', name: 'Chomik Syryjski', image: syry,
    traits: 'Samotnik, łagodny', weight: '100-180 g', height: '15-18 cm' },
  { id: 7, category: 'hamster', badge: 'Chomik', name: 'Chomik Dżungarski', image: nor,
    traits: 'Ruchliwy i ciekawy otoczenia', weight: '30-50 g', height: '7-10 cm' },
  { id: 8, category: 'turtle', badge: 'Żółw', name: 'Żółw stepowy', image: zolw,
    traits: 'Powolny, spokojny, aktywny za dnia', weight: '0,5-1,5 kg',
    height: '15-22 cm długości karapaksu' },
  { id: 9, category: 'bird', badge: 'Ptak', name: 'Papużka falista', image: papuzka,
    traits: 'Towarzyska, ciekawska i bardzo głośna', weight: '30-40 g', height: '18-20 cm' },
]
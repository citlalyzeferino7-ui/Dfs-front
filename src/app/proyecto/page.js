import Link from "next/link";
export default function ProyectoPage(){
    return(
        <main>
            <h1>este es mi Proyecto</h1>
            <p>este es un proyecto sobre una joyeria</p>
              <ul>
        <li><Link href="/login">ir al login</Link></li>
         <li><Link href="/productos">ir a productos</Link></li>
      </ul>
        </main>
    );
}
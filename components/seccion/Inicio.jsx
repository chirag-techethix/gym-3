import React from "react";
import styles from "../../styles/inicio.module.scss";

import Image from "next/image";
import fondo from "../../public/imgGym/inicio.jpg";

export default function Inicio({ onLoadingComplete }) {
  return (
    <div className={styles.containInicio}>
      <div className={styles.containText}>
        <h1>
          TRANSFORM <br /> <strong>YOUR BODY</strong>
        </h1>
        <p>
          Our team of highly trained coaches will help you
          transform your body and achieve your fitness goals, so you can
          feel and look better than ever.
        </p>
        <button>Get Started</button>
      </div>

      <div className={styles.fondoInicio}>
        <Image
          src={fondo}
          priority
          alt="fondo inicio"
          onLoadingComplete={onLoadingComplete}
        />
      </div>
    </div>
  );
}

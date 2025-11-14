import React from "react";
import styles from "../../styles/ofertas.module.scss";

export default function Ofertas() {
  return (
    <div className={styles.containOfertas}>
      <div className={styles.titleSeccion}>
        <h1>
          OUR <strong>PROGRAMS</strong>
        </h1>
      </div>

      <div className={styles.containCards}>
        <div className={styles.cardOfertas}>
          <div className={styles.infoOferta}>
            <h2>YOGA</h2>
            <p>
              Yoga combines meditation, breathing, and body posture techniques
              to improve the health and wellness of body and mind.
              Through regular yoga practice, you can experience
              benefits such as stress reduction, improved
              flexibility and muscle strength, and connection with your
              inner self. Yoga is a valuable tool to achieve your
              health and wellness goals.
            </p>
          </div>
          <div className={styles.videoOfertas}>
            <video autoPlay muted loop>
              <source src="/videosGym/yoga.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        <div className={styles.cardOfertasAlternativa}>
          <div className={styles.infoOferta}>
            <h2>CARDIO</h2>
            <p>
              Cardio is exercise that increases heart rate and
              breathing to improve heart and lung health. Through
              exercises like running, walking, cycling and
              swimming, cardio improves endurance and cardiovascular strength,
              preventing disease and improving overall health.
            </p>
          </div>
          <div className={styles.videoOfertas}>
            <video autoPlay muted loop>
              <source src="/videosGym/cardio.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        <div className={styles.cardOfertas}>
          <div className={styles.infoOferta}>
            <h2>STRENGTH TRAINING</h2>
            <p>
              Strength training is a type of exercise that focuses on the
              development and strengthening of body muscles. Through
              the use of weights and other resistance training equipment,
              strength training helps increase muscle mass, improve
              strength and physical endurance, and prevent injuries. Strength
              training is an effective way to improve health and overall
              fitness.
            </p>
          </div>
          <div className={styles.videoOfertas}>
            <video autoPlay muted loop>
              <source src="/videosGym/fuerza.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        <div className={styles.cardOfertasAlternativa}>
          <div className={styles.infoOferta}>
            <h2>BOXING</h2>
            <p>
              Boxing is a sport that combines fighting techniques with punches
              to improve fitness and coordination. Through
              training in boxing techniques, you can improve
              cardiovascular endurance, muscle strength and reaction
              ability. Boxing is an effective form of exercise and can also
              help improve self-confidence and self-esteem.
            </p>
          </div>
          <div className={styles.videoOfertas}>
            <video autoPlay muted loop>
              <source src="/videosGym/boxeo.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import styles from "../../styles/contacto.module.scss";
import Link from "next/link";
import LogoFull from "../logoFull";

export default function Contacto() {
  return (
    <div className={styles.containContacto}>
      <div className={styles.containMapa}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d22337.144420865658!2d-65.4630018569037!3d-33.67176298687444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses!2sar!4v1680216398518!5m2!1ses!2sar"
          style={{ border: "none" }}
          className={styles.mapa}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        <div className={styles.containInfo}>
          <h2>Information</h2>

          <h3>Location</h3>
          <p>Near City Center, Indore, Madhya Pradesh, India</p>

          <h3>Phone</h3>
          <p>11-65457823</p>

          <h3>Email</h3>
          <p>TriforceClub@gmail.com</p>
        </div>
      </div>

      <div className={styles.containData}>
        <div className={styles.containCopy}>
          <LogoFull />
          <div>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Email Address"
            />
            <button>Subscribe</button>
          </div>
          <p>
            Copyright © 2025 <br />
            Powered By Triforce Club <br />
            2025 TechEthix. All rights reserved.
          </p>
        </div>
        <div className={styles.containClases}>
          <h2>Our Classes</h2>
          <ul>
            <li>
              <a>Yoga</a>
            </li>
            <li>
              <a>Cardio</a>
            </li>
            <li>
              <a>Strength Training</a>
            </li>
            <li>
              <a>Boxing</a>
            </li>
          </ul>
        </div>
        <div className={styles.containHorarios}>
          <h2>Hours</h2>
          <ul>
            <li>
              <p>
                <strong> Monday - Friday</strong>
              </p>
            </li>
            <li className={styles.info}>
              <p> 8:00 AM - 10:00 PM</p>
            </li>
            <li>
              <p>
                <strong> Saturday</strong>
              </p>
            </li>
            <li className={styles.info}>
              <p> 9:00 AM - 8:00 PM</p>
            </li>
            <li>
              <p>
                <strong> Sunday</strong>
              </p>
            </li>
            <li className={styles.info}>
              <p> Closed</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

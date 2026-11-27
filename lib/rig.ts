import * as THREE from "three";

/**
 * CameraRig'in her karede yumuşatarak güncellediği sahne parametreleri.
 * Kase parçaları, buhar ve et suyu bu değerleri kendi `useFrame`'lerinde okur.
 */
export const rig = {
  /** Üst malzemelerin ayrılma miktarı (0..1) */
  explode: 0,
  /** Eriştenin et suyundan yükselmesi (0..1) */
  noodleLift: 0,
  /** Buhar yoğunluğu */
  steam: 0.7,
  /** Et suyu parlaması */
  glow: 0.3,
  /** Sürükle-döndür etkinliği (0..1) */
  interact: 0,
  /**
   * Kasenin dönüşünün tersi. Patlatma yönleri sahne uzayında tanımlıdır (yukarı, sağ, arka);
   * bu sayede kase hangi açıda olursa olsun malzemeler hep aynı yönlere ayrılır.
   */
  orientInverse: new THREE.Quaternion(),
};

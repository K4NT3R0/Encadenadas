// Configuracion de AdMob por defecto (SIEMPRE modo pruebas de Google).
// GitHub Actions inyecta los IDs reales UNICAMENTE en la Fase 2 al compilar el .aab de Google Play.
window.ENCADENADAS_ADMOB_CONFIG = {
  bannerId: "ca-app-pub-3940256099942544/6300978111",
  interstitialId: "ca-app-pub-3940256099942544/1033173712",
  rewardedId: "ca-app-pub-3940256099942544/5224354917",
  isTesting: true,
  testingDevices: []
};

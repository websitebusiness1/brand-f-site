// Each province and the shipping region it's charged as.
const LUZON = 'Abra,Albay,Apayao,Aurora,Bataan,Batanes,Batangas,Benguet,Bulacan,Cagayan,Camarines Norte,Camarines Sur,Catanduanes,Cavite,Ifugao,Ilocos Norte,Ilocos Sur,Isabela,Kalinga,La Union,Laguna,Marinduque,Masbate,Mountain Province,Nueva Ecija,Nueva Vizcaya,Occidental Mindoro,Oriental Mindoro,Palawan,Pampanga,Pangasinan,Quezon,Quirino,Rizal,Romblon,Sorsogon,Tarlac,Zambales';
const VISAYAS = 'Aklan,Antique,Biliran,Bohol,Capiz,Cebu,Eastern Samar,Guimaras,Iloilo,Leyte,Negros Occidental,Negros Oriental,Northern Samar,Samar,Siquijor,Southern Leyte';
const MINDANAO = 'Agusan del Norte,Agusan del Sur,Basilan,Bukidnon,Camiguin,Cotabato,Davao de Oro,Davao del Norte,Davao del Sur,Davao Occidental,Davao Oriental,Dinagat Islands,Lanao del Norte,Lanao del Sur,Maguindanao del Norte,Maguindanao del Sur,Misamis Occidental,Misamis Oriental,Sarangani,South Cotabato,Sultan Kudarat,Sulu,Surigao del Norte,Surigao del Sur,Tawi-Tawi,Zamboanga del Norte,Zamboanga del Sur,Zamboanga Sibugay';

export const PROVINCE_REGION: Record<string, string> = Object.fromEntries([
  ['Metro Manila', 'metro_manila'],
  ...LUZON.split(',').map((p) => [p, 'luzon']),
  ...VISAYAS.split(',').map((p) => [p, 'visayas']),
  ...MINDANAO.split(',').map((p) => [p, 'mindanao']),
]);

export const PROVINCES = Object.keys(PROVINCE_REGION).sort((a, b) => a.localeCompare(b));

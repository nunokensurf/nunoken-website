(() => {
  "use strict";

  const language = new URLSearchParams(window.location.search).get("lang");
  if (!["fr", "de", "es"].includes(language)) return;

  const dictionary = {};
  const add = (en, fr, de, es) => { dictionary[en] = { fr, de, es }; };

  add("Skip to content", "Aller au contenu", "Zum Inhalt springen", "Ir al contenido");
  add("Product", "Produit", "Produkt", "Producto");
  add("Guide (Japanese)", "Guide (japonais)", "Anleitung (Japanisch)", "Guía (japonés)");
  add("What's new", "Nouveautés", "Neuigkeiten", "Novedades");
  add("Features", "Fonctions", "Funktionen", "Funciones");
  add("Plans", "Formules", "Tarife", "Planes");
  add("Turn records into", "Transformer les données en", "Aus Aufzeichnungen wird", "Convierte los registros en");
  add("understanding.", "compréhension.", "Verständnis.", "comprensión.");
  add("More ways to", "Plus de façons de", "Handball auf", "Más formas de");
  add("enjoy handball.", "profiter du handball.", "neue Arten erleben.", "disfrutar del balonmano.");
  add("nunoken makes handball games and match analysis apps, from playing for fun to reviewing what happened on court.", "nunoken développe des jeux de handball et des applications d’analyse de match.", "nunoken entwickelt Handballspiele und Apps zur Spielanalyse.", "nunoken desarrolla juegos de balonmano y aplicaciones para analizar partidos.");
  add("Play handball games", "Jouer au handball", "Handballspiele spielen", "Jugar al balonmano");
  add("Enjoy the tactics of handball through games.", "Découvrez la tactique du handball en jouant.", "Erleben Sie Handballtaktik im Spiel.", "Disfruta de la táctica del balonmano jugando.");
  add("Record and analyze matches", "Enregistrer et analyser les matchs", "Spiele erfassen und analysieren", "Registrar y analizar partidos");
  add("Log shots and saves, then review team and player performance.", "Enregistrez les tirs et les arrêts, puis analysez les performances des équipes et des joueurs.", "Erfassen Sie Würfe und Paraden und analysieren Sie Team- und Spielerleistungen.", "Registra lanzamientos y paradas y analiza el rendimiento del equipo y de los jugadores.");
  add("nunoken builds sports analysis software that helps coaches and analysts make better decisions during and after the game.", "nunoken développe des logiciels d’analyse sportive qui aident les entraîneurs et les analystes à mieux décider pendant et après le match.", "nunoken entwickelt Sportanalyse-Software, die Trainer und Analysten während und nach dem Spiel bei besseren Entscheidungen unterstützt.", "nunoken desarrolla software de análisis deportivo para ayudar a entrenadores y analistas a tomar mejores decisiones durante y después del partido.");
  add("Explore Handball Analyzer", "Découvrir Handball Analyzer", "Handball Analyzer entdecken", "Descubrir Handball Analyzer");
  add("See the meaning", "Comprendre le sens", "Die Bedeutung", "Descubre el significado");
  add("behind the numbers.", "derrière les chiffres.", "hinter den Zahlen.", "detrás de los números.");
  add("Turn every event in a match into information for review and the next decision—without adding unnecessary complexity to the recording workflow.", "Transformez chaque événement du match en information utile pour l’analyse et la prochaine décision, sans compliquer la saisie.", "Machen Sie jedes Spielereignis zu einer Grundlage für Auswertung und nächste Entscheidungen – ohne den Erfassungsablauf unnötig zu verkomplizieren.", "Convierte cada evento del partido en información útil para revisar y decidir, sin añadir complejidad innecesaria al registro.");
  add("A Windows app for recording handball matches and analyzing teams, players and goalkeepers in real time. Version 1.1 supports Japanese and English.", "Une application Windows pour enregistrer les matchs de handball et analyser en temps réel les équipes, joueurs et gardiens. La version 1.1 prend en charge le japonais et l’anglais.", "Eine Windows-App zur Aufzeichnung von Handballspielen und Echtzeitanalyse von Teams, Spielern und Torhütern. Version 1.1 unterstützt Japanisch und Englisch.", "Una aplicación para Windows que registra partidos de balonmano y analiza equipos, jugadores y porteros en tiempo real. La versión 1.1 admite japonés e inglés.");
  add("Record the match.", "Enregistrez le match.", "Spiel aufzeichnen.", "Registra el partido.");
  add("Analyze it live.", "Analysez-le en direct.", "Live analysieren.", "Analízalo en directo.");
  add("Product details", "Détails du produit", "Produktdetails", "Detalles del producto");
  add("Sports analysis software.", "Logiciel d’analyse sportive.", "Software für Sportanalyse.", "Software de análisis deportivo.");

  add("HANDBALL MATCH ANALYSIS", "ANALYSE DE MATCH DE HANDBALL", "HANDBALL-SPIELANALYSE", "ANÁLISIS DE PARTIDOS DE BALONMANO");
  add("Handball Analyzer brings live match recording, team and player analysis, goalkeeper analysis and PDF reports together in one Windows application.", "Handball Analyzer réunit dans une seule application Windows la saisie en direct, l’analyse des équipes, des joueurs et des gardiens, ainsi que les rapports PDF.", "Handball Analyzer vereint Live-Spielerfassung, Team-, Spieler- und Torhüteranalyse sowie PDF-Berichte in einer Windows-Anwendung.", "Handball Analyzer reúne en una aplicación para Windows el registro en directo, el análisis de equipos, jugadores y porteros y los informes PDF.");
  add("Install free from Microsoft Store", "Installer gratuitement depuis Microsoft Store", "Kostenlos im Microsoft Store installieren", "Instalar gratis desde Microsoft Store");
  add("Compare FREE and PRO", "Comparer FREE et PRO", "FREE und PRO vergleichen", "Comparar FREE y PRO");
  add("Install securely from Microsoft Store. PRO is available as an in-app subscription.", "Installation sécurisée depuis Microsoft Store. PRO est proposé sous forme d’abonnement dans l’application.", "Sichere Installation über den Microsoft Store. PRO ist als In-App-Abonnement erhältlich.", "Instalación segura desde Microsoft Store. PRO está disponible como suscripción dentro de la aplicación.");
  add("Actual application screen using demo data", "Écran réel de l’application avec données de démonstration", "Echter App-Bildschirm mit Demodaten", "Pantalla real de la aplicación con datos de demostración");
  add("Faster recording.", "Saisie plus rapide.", "Schnellere Erfassung.", "Registro más rápido.");
  add("Clearer analysis.", "Analyse plus claire.", "Klarere Analyse.", "Análisis más claro.");
  add("Version 1.1 refreshes the main experience while preserving existing data, backups and reports.", "La version 1.1 modernise l’expérience tout en conservant les données, sauvegardes et rapports existants.", "Version 1.1 modernisiert die Bedienung und bewahrt vorhandene Daten, Sicherungen und Berichte.", "La versión 1.1 renueva la experiencia y conserva los datos, copias de seguridad e informes existentes.");
  add("Broadcast-style dark design", "Design sombre inspiré des retransmissions", "Dunkles Design im Broadcast-Stil", "Diseño oscuro de estilo televisivo");
  add("Match-day controls", "Commandes adaptées au match", "Bedienung für den Spieltag", "Controles para el día del partido");
  add("Visual analysis", "Analyse visuelle", "Visuelle Analyse", "Análisis visual");
  add("Japanese and English", "Japonais et anglais", "Japanisch und Englisch", "Japonés e inglés");
  add("A consistent, high-contrast visual system across match input, live analysis, results and reports.", "Un système visuel cohérent et contrasté pour la saisie, l’analyse en direct, les résultats et les rapports.", "Ein einheitliches, kontrastreiches Design für Erfassung, Live-Analyse, Ergebnisse und Berichte.", "Un sistema visual coherente y de alto contraste para el registro, el análisis en directo, los resultados y los informes.");
  add("Larger controls and a clearer recording flow help operators work quickly during live matches.", "Des commandes plus grandes et un flux plus clair facilitent une saisie rapide pendant les matchs.", "Größere Bedienelemente und ein klarer Ablauf ermöglichen schnelles Arbeiten im Live-Spiel.", "Controles más grandes y un flujo más claro permiten trabajar con rapidez durante el partido.");
  add("Comparison bars, heat maps, shot courses, scoring timelines and player tables make trends easier to spot.", "Barres comparatives, cartes thermiques, trajectoires de tir, chronologies et tableaux rendent les tendances plus visibles.", "Vergleichsbalken, Heatmaps, Wurfwege, Torverläufe und Spielertabellen machen Trends leichter erkennbar.", "Barras comparativas, mapas de calor, trayectorias, líneas de tiempo y tablas facilitan detectar tendencias.");
  add("The app follows the Windows language on first use and can be switched at any time in Settings.", "Au premier lancement, l’application suit la langue de Windows et peut ensuite être modifiée dans les paramètres.", "Beim ersten Start übernimmt die App die Windows-Sprache; sie kann jederzeit in den Einstellungen geändert werden.", "En el primer uso, la aplicación sigue el idioma de Windows y puede cambiarse en cualquier momento desde Ajustes.");
  add("Microsoft Store rollout timing can vary by device and region.", "Le déploiement sur Microsoft Store peut varier selon l’appareil et la région.", "Die Bereitstellung im Microsoft Store kann je nach Gerät und Region variieren.", "La disponibilidad en Microsoft Store puede variar según el dispositivo y la región.");
  add("One flow from input", "Un seul flux, de la saisie", "Ein Ablauf von der Eingabe", "Un solo flujo desde el registro");
  add("to post-match review.", "à l’analyse après-match.", "bis zur Nachanalyse.", "hasta el análisis posterior.");
  add("Record SHOT, turnover, goalkeeper events, suspensions and corrections. The same data powers live and post-match analysis.", "Enregistrez les tirs, pertes de balle, actions du gardien, exclusions et corrections. Les mêmes données alimentent l’analyse en direct et après le match.", "Erfassen Sie Würfe, Ballverluste, Torhüteraktionen, Zeitstrafen und Korrekturen. Dieselben Daten dienen der Live- und Nachanalyse.", "Registra lanzamientos, pérdidas, acciones del portero, exclusiones y correcciones. Los mismos datos sirven para el análisis en directo y posterior.");
  add("Match recording", "Saisie du match", "Spielerfassung", "Registro del partido");
  add("Select a player and shot position, then record the result. Undo and history editing help correct mistakes.", "Sélectionnez un joueur et une position de tir, puis enregistrez le résultat. L’annulation et la modification de l’historique permettent de corriger les erreurs.", "Spieler und Wurfposition wählen, Ergebnis erfassen. Rückgängig und Verlaufsbearbeitung helfen bei Korrekturen.", "Selecciona un jugador y la posición de lanzamiento y registra el resultado. Deshacer y editar el historial permiten corregir errores.");
  add("Live analysis", "Analyse en direct", "Live-Analyse", "Análisis en directo");
  add("Follow shot percentage, attack efficiency, turnover rate, goalkeeper save rate and match momentum.", "Suivez le pourcentage de tirs, l’efficacité offensive, les pertes de balle, les arrêts du gardien et la dynamique du match.", "Verfolgen Sie Wurfquote, Angriffseffizienz, Ballverluste, Torhüterquote und Spielverlauf.", "Sigue el porcentaje de tiro, la eficacia de ataque, las pérdidas, las paradas del portero y el ritmo del partido.");
  add("Team analysis", "Analyse d’équipe", "Teamanalyse", "Análisis de equipo");
  add("Compare attack, defense, shots, goalkeepers and scoring periods for both teams.", "Comparez l’attaque, la défense, les tirs, les gardiens et les périodes de score des deux équipes.", "Vergleichen Sie Angriff, Abwehr, Würfe, Torhüter und Torphasen beider Teams.", "Compara ataque, defensa, lanzamientos, porteros y periodos de anotación de ambos equipos.");
  add("Player career reports", "Rapports de carrière des joueurs", "Karriereberichte der Spieler", "Informes de trayectoria del jugador");
  add("Track goals, shots, efficiency, turnovers, positions and courses across multiple matches.", "Suivez buts, tirs, efficacité, pertes de balle, positions et trajectoires sur plusieurs matchs.", "Verfolgen Sie Tore, Würfe, Effizienz, Ballverluste, Positionen und Wurfwege über mehrere Spiele.", "Sigue goles, lanzamientos, eficacia, pérdidas, posiciones y trayectorias en varios partidos.");
  add("Goalkeeper analysis", "Analyse des gardiens", "Torhüteranalyse", "Análisis de porteros");
  add("Review save percentage, shot position, shot type and course patterns.", "Analysez le taux d’arrêts, la position, le type et les trajectoires des tirs.", "Prüfen Sie Fangquote, Wurfposition, Wurfart und Wurfmuster.", "Revisa el porcentaje de paradas, la posición, el tipo y la trayectoria de los lanzamientos.");
  add("Scoring by time", "Buts par période", "Tore nach Zeit", "Goles por tiempo");
  add("See first-half and second-half scoring momentum at one-minute resolution.", "Visualisez la dynamique des buts en première et seconde période, minute par minute.", "Sehen Sie den Torverlauf der ersten und zweiten Halbzeit minutengenau.", "Consulta el ritmo de anotación de cada parte minuto a minuto.");
  add("PDF reports", "Rapports PDF", "PDF-Berichte", "Informes PDF");
  add("Preview reports with FREE and save PDF files with PRO for meetings and sharing.", "Prévisualisez les rapports avec FREE et enregistrez les PDF avec PRO pour les réunions et le partage.", "Berichte mit FREE ansehen und mit PRO als PDF für Besprechungen und Austausch speichern.", "Previsualiza informes con FREE y guarda archivos PDF con PRO para reuniones y compartirlos.");
  add("See how it works", "Découvrez son utilisation", "So funktioniert es", "Descubre cómo funciona");
  add("during a real match.", "pendant un vrai match.", "im echten Spiel.", "durante un partido real.");
  add("Watch players, shot positions and outcomes being recorded courtside. These videos show how Handball Analyzer fits into the flow of a live match.", "Regardez comment les joueurs, les positions de tir et les résultats sont saisis au bord du terrain. Ces vidéos montrent comment Handball Analyzer s’intègre au déroulement d’un match.", "Sehen Sie, wie Spieler, Wurfpositionen und Ergebnisse direkt am Spielfeld erfasst werden. Die Videos zeigen, wie Handball Analyzer in den Ablauf eines Live-Spiels passt.", "Mira cómo se registran jugadores, posiciones de lanzamiento y resultados junto a la pista. Estos vídeos muestran cómo Handball Analyzer se integra en un partido en directo.");
  add("Record while watching the court", "Saisir tout en suivant le terrain", "Erfassen und das Spielfeld im Blick behalten", "Registrar mientras observas la pista");
  add("Follow the action and record the player, shot position and result from courtside.", "Suivez l’action et enregistrez depuis le bord du terrain le joueur, la position de tir et le résultat.", "Verfolgen Sie das Spiel und erfassen Sie Spieler, Wurfposition und Ergebnis direkt am Spielfeld.", "Sigue la acción y registra junto a la pista el jugador, la posición de lanzamiento y el resultado.");
  add("Capture events with fewer steps", "Saisir les actions en quelques gestes", "Ereignisse mit wenigen Schritten erfassen", "Registrar eventos en menos pasos");
  add("Select the information needed during the match from a single screen.", "Sélectionnez depuis un seul écran les informations nécessaires pendant le match.", "Wählen Sie alle während des Spiels benötigten Angaben auf einem Bildschirm aus.", "Selecciona desde una sola pantalla la información necesaria durante el partido.");
  add("Turn records into numbers instantly", "Transformer immédiatement les actions en chiffres", "Aufzeichnungen sofort in Kennzahlen verwandeln", "Convertir los registros en cifras al instante");
  add("Recorded events are immediately reflected in the score and key performance indicators.", "Les actions enregistrées sont immédiatement répercutées dans le score et les principaux indicateurs.", "Erfasste Ereignisse werden sofort im Spielstand und in den wichtigsten Kennzahlen angezeigt.", "Los eventos registrados se reflejan inmediatamente en el marcador y en los indicadores principales.");
  add("Your browser does not support video playback.", "Votre navigateur ne prend pas en charge la lecture vidéo.", "Ihr Browser unterstützt die Videowiedergabe nicht.", "Tu navegador no admite la reproducción de vídeo.");
  add("Record once.", "Enregistrez une fois.", "Einmal erfassen.", "Registra una vez.");
  add("Use the data everywhere.", "Utilisez les données partout.", "Daten überall nutzen.", "Usa los datos en todas partes.");
  add("Move from match preparation to live decisions and post-match review without re-entering data.", "Passez de la préparation aux décisions en direct puis à l’analyse après-match sans ressaisir les données.", "Von der Vorbereitung über Live-Entscheidungen bis zur Nachanalyse – ohne Daten erneut einzugeben.", "Pasa de la preparación a las decisiones en directo y al análisis posterior sin volver a introducir datos.");
  add("Create a match", "Créer un match", "Spiel anlegen", "Crear un partido");
  add("Prepare teams and players", "Préparer équipes et joueurs", "Teams und Spieler vorbereiten", "Preparar equipos y jugadores");
  add("Record events", "Enregistrer les actions", "Ereignisse erfassen", "Registrar eventos");
  add("SHOT, TO, GK and more", "TIR, perte de balle, GB et plus", "WURF, TO, TW und mehr", "TIRO, pérdida, portero y más");
  add("Analyze live", "Analyser en direct", "Live analysieren", "Analizar en directo");
  add("Follow KPIs and momentum", "Suivre les indicateurs et la dynamique", "Kennzahlen und Spielverlauf verfolgen", "Seguir indicadores y dinámica");
  add("Finish the match", "Terminer le match", "Spiel beenden", "Finalizar el partido");
  add("Review and edit history", "Vérifier et modifier l’historique", "Verlauf prüfen und bearbeiten", "Revisar y editar el historial");
  add("Open reports", "Ouvrir les rapports", "Berichte öffnen", "Abrir informes");
  add("Study team and player trends", "Étudier les tendances des équipes et joueurs", "Team- und Spielertrends auswerten", "Estudiar tendencias de equipos y jugadores");
  add("Share PDF", "Partager le PDF", "PDF teilen", "Compartir PDF");
  add("Save files with PRO", "Enregistrer avec PRO", "Dateien mit PRO speichern", "Guardar archivos con PRO");
  add("Start with one match.", "Commencez avec un match.", "Mit einem Spiel starten.", "Empieza con un partido.");
  add("Go PRO for continuity.", "Passez à PRO pour continuer.", "Mit PRO dauerhaft arbeiten.", "Pásate a PRO para continuar.");
  add("FREE includes match recording and the main analysis tools. PRO removes the match limit and enables PDF file saving.", "FREE comprend la saisie et les principaux outils d’analyse. PRO supprime la limite de matchs et permet d’enregistrer les PDF.", "FREE enthält Spielerfassung und die wichtigsten Analysewerkzeuge. PRO entfernt das Spiellimit und ermöglicht PDF-Speicherung.", "FREE incluye el registro y las principales herramientas de análisis. PRO elimina el límite de partidos y permite guardar PDF.");
  add("Feature", "Fonction", "Funktion", "Función");
  add("Saved matches", "Matchs enregistrés", "Gespeicherte Spiele", "Partidos guardados");
  add("Match recording", "Saisie du match", "Spielerfassung", "Registro del partido");
  add("Team and player analysis", "Analyse équipe et joueurs", "Team- und Spieleranalyse", "Análisis de equipo y jugadores");
  add("PDF preview", "Aperçu PDF", "PDF-Vorschau", "Vista previa de PDF");
  add("1 match", "1 match", "1 Spiel", "1 partido");
  add("Unlimited", "Illimité", "Unbegrenzt", "Ilimitados");
  add("Included", "Inclus", "Enthalten", "Incluido");
  add("Not included", "Non inclus", "Nicht enthalten", "No incluido");
  add("Save PDF files", "Enregistrer les PDF", "PDF-Dateien speichern", "Guardar archivos PDF");
  add("Price", "Prix", "Preis", "Precio");
  add("Free", "Gratuit", "Kostenlos", "Gratis");
  add("Install free", "Installer gratuitement", "Kostenlos installieren", "Instalar gratis");
  add("Install from Microsoft Store and start with one saved match.", "Installez depuis Microsoft Store et commencez avec un match enregistré.", "Im Microsoft Store installieren und mit einem gespeicherten Spiel starten.", "Instálala desde Microsoft Store y empieza con un partido guardado.");
  add("Purchase from Plans & Purchase inside the installed app.", "Achetez depuis « Formules et achat » dans l’application installée.", "Kauf über „Tarife und Kauf“ in der installierten App.", "Compra desde «Planes y compra» dentro de la aplicación instalada.");
  add("Built in Japan.", "Conçu au Japon.", "In Japan entwickelt.", "Creado en Japón.");
  add("Ready for the world.", "Prêt pour le monde.", "Bereit für die Welt.", "Listo para el mundo.");
  add("Version 1.1 supports Japanese and English. On first use, non-Japanese Windows environments open in English. You can switch languages at any time from Settings.", "La version 1.1 prend en charge le japonais et l’anglais. Sur un Windows non japonais, l’application s’ouvre d’abord en anglais. La langue peut être modifiée à tout moment dans les paramètres.", "Version 1.1 unterstützt Japanisch und Englisch. In nicht-japanischen Windows-Umgebungen startet die App zunächst auf Englisch. Die Sprache kann jederzeit in den Einstellungen geändert werden.", "La versión 1.1 admite japonés e inglés. En Windows no japonés, la aplicación se abre inicialmente en inglés. El idioma puede cambiarse en cualquier momento desde Ajustes.");
  add("For teams, coaches and analysts worldwide", "Pour les équipes, entraîneurs et analystes du monde entier", "Für Teams, Trainer und Analysten weltweit", "Para equipos, entrenadores y analistas de todo el mundo");
  add("Your team's records", "Les données de votre équipe", "Die Daten Ihres Teams", "Los datos de tu equipo");
  add("stay on your PC.", "restent sur votre PC.", "bleiben auf Ihrem PC.", "se quedan en tu PC.");
  add("Match, team and player data are stored locally on the user's computer. The app does not send match data to nunoken servers or external AI services.", "Les données de match, d’équipe et de joueurs sont stockées localement sur l’ordinateur. L’application ne les envoie ni aux serveurs nunoken ni à des services d’IA externes.", "Spiel-, Team- und Spielerdaten werden lokal auf dem Computer gespeichert. Die App sendet keine Spieldaten an nunoken-Server oder externe KI-Dienste.", "Los datos de partidos, equipos y jugadores se guardan localmente en el ordenador. La aplicación no los envía a servidores de nunoken ni a servicios externos de IA.");
  add("Local storage", "Stockage local", "Lokale Speicherung", "Almacenamiento local");
  add("Your match, team and player records are stored on your computer.", "Vos données de matchs, équipes et joueurs sont stockées sur votre ordinateur.", "Ihre Spiel-, Team- und Spielerdaten werden auf Ihrem Computer gespeichert.", "Los datos de partidos, equipos y jugadores se guardan en tu ordenador.");
  add("Backup and restore", "Sauvegarde et restauration", "Sichern und Wiederherstellen", "Copia de seguridad y restauración");
  add("Create backup files and restore them when needed.", "Créez des fichiers de sauvegarde et restaurez-les si nécessaire.", "Erstellen Sie Sicherungsdateien und stellen Sie sie bei Bedarf wieder her.", "Crea copias de seguridad y restáuralas cuando sea necesario.");
  add("Automatic backups", "Sauvegardes automatiques", "Automatische Sicherungen", "Copias automáticas");
  add("Safety backups are created at important points such as startup and match completion.", "Des sauvegardes de sécurité sont créées à des moments importants, notamment au démarrage et à la fin d’un match.", "Sicherungskopien werden an wichtigen Punkten wie beim Start und Spielende erstellt.", "Se crean copias de seguridad en momentos importantes, como al iniciar y finalizar un partido.");
  add("Database checks", "Contrôle de la base de données", "Datenbankprüfung", "Comprobación de la base de datos");
  add("The app checks database integrity and guides recovery if a problem is detected.", "L’application vérifie l’intégrité de la base de données et guide la récupération en cas de problème.", "Die App prüft die Datenbankintegrität und unterstützt bei der Wiederherstellung, wenn ein Problem erkannt wird.", "La aplicación comprueba la integridad de la base de datos y guía la recuperación si detecta un problema.");
  add("Frequently asked questions", "Questions fréquentes", "Häufig gestellte Fragen", "Preguntas frecuentes");
  add("Key information for evaluating Handball Analyzer.", "Informations essentielles pour évaluer Handball Analyzer.", "Wichtige Informationen zur Bewertung von Handball Analyzer.", "Información clave para evaluar Handball Analyzer.");
  add("Can I use the app in English?", "Puis-je utiliser l’application en anglais ?", "Kann ich die App auf Englisch verwenden?", "¿Puedo usar la aplicación en inglés?");
  add("Yes. Version 1.1 supports Japanese and English. Change the display language from Settings.", "Oui. La version 1.1 prend en charge le japonais et l’anglais. Modifiez la langue d’affichage dans les paramètres.", "Ja. Version 1.1 unterstützt Japanisch und Englisch. Die Anzeigesprache kann in den Einstellungen geändert werden.", "Sí. La versión 1.1 admite japonés e inglés. Cambia el idioma desde Ajustes.");
  add("What can I do with FREE?", "Que puis-je faire avec FREE ?", "Was ist mit FREE möglich?", "¿Qué puedo hacer con FREE?");
  add("FREE includes match recording, live analysis, team and player analysis, and PDF preview, with one saved match.", "FREE comprend la saisie du match, l’analyse en direct, l’analyse des équipes et joueurs et l’aperçu PDF, avec un match enregistré.", "FREE enthält Spielerfassung, Live-, Team- und Spieleranalyse sowie PDF-Vorschau bei einem gespeicherten Spiel.", "FREE incluye registro, análisis en directo, análisis de equipo y jugadores y vista previa de PDF, con un partido guardado.");
  add("Where is my data stored?", "Où mes données sont-elles stockées ?", "Wo werden meine Daten gespeichert?", "¿Dónde se guardan mis datos?");
  add("Match, team and player data are stored locally on your PC. Backup and restore tools are included.", "Les données de match, d’équipe et de joueurs sont stockées localement sur votre PC. Les outils de sauvegarde et restauration sont inclus.", "Spiel-, Team- und Spielerdaten werden lokal auf Ihrem PC gespeichert. Sicherungs- und Wiederherstellungsfunktionen sind enthalten.", "Los datos de partidos, equipos y jugadores se guardan localmente en tu PC. Incluye herramientas de copia y restauración.");
  add("Is an internet connection required?", "Une connexion Internet est-elle nécessaire ?", "Ist eine Internetverbindung erforderlich?", "¿Se necesita conexión a Internet?");
  add("Recording and local analysis work on your PC. Microsoft Store connectivity is required for installation, PRO purchase and licence refresh or restore.", "La saisie et l’analyse locale fonctionnent sur votre PC. Une connexion à Microsoft Store est nécessaire pour l’installation, l’achat de PRO et l’actualisation ou la restauration de la licence.", "Erfassung und lokale Analyse funktionieren auf Ihrem PC. Für Installation, PRO-Kauf sowie Lizenzaktualisierung oder -wiederherstellung ist eine Verbindung zum Microsoft Store erforderlich.", "El registro y análisis local funcionan en tu PC. Se necesita conexión con Microsoft Store para instalar, comprar PRO y actualizar o restaurar la licencia.");
  add("Try your first match free.", "Essayez gratuitement votre premier match.", "Testen Sie Ihr erstes Spiel kostenlos.", "Prueba gratis tu primer partido.");
  add("Install Handball Analyzer and explore match recording, live analysis, team and player reports, and PDF preview.", "Installez Handball Analyzer et découvrez la saisie de matchs, l’analyse en direct, les rapports d’équipe et de joueurs et l’aperçu PDF.", "Installieren Sie Handball Analyzer und entdecken Sie Spielerfassung, Live-Analyse, Team- und Spielerberichte sowie PDF-Vorschau.", "Instala Handball Analyzer y descubre el registro, el análisis en directo, los informes de equipo y jugadores y la vista previa de PDF.");
  add("Install from Microsoft Store", "Installer depuis Microsoft Store", "Im Microsoft Store installieren", "Instalar desde Microsoft Store");
  add("Privacy Policy", "Politique de confidentialité", "Datenschutzerklärung", "Política de privacidad");
  add("Select language", "Choisir la langue", "Sprache auswählen", "Elegir idioma");

  add("Support", "Assistance", "Support", "Soporte");
  add("Handball Analyzer support", "Assistance Handball Analyzer", "Support für Handball Analyzer", "Soporte de Handball Analyzer");
  add("Installation and purchases", "Installation et achats", "Installation und Käufe", "Instalación y compras");
  add("For help with the Windows app, see the support information on the Microsoft Store product page.", "Pour obtenir de l’aide sur l’application Windows, consultez les informations d’assistance sur la page du produit dans le Microsoft Store.", "Hilfe zur Windows-App finden Sie in den Supportinformationen auf der Produktseite im Microsoft Store.", "Para obtener ayuda con la aplicación de Windows, consulta la información de soporte en la página del producto en Microsoft Store.");
  add("Apple version", "Version Apple", "Apple-Version", "Versión para Apple");
  add("Details about the Apple release will be posted here once confirmed.", "Les informations sur la sortie de la version Apple seront publiées ici une fois confirmées.", "Sobald die Angaben zur Veröffentlichung der Apple-Version feststehen, erscheinen sie hier.", "Los detalles sobre el lanzamiento de la versión para Apple se publicarán aquí cuando estén confirmados.");
  add("Which versions of Windows are supported?", "Quelles versions de Windows sont prises en charge ?", "Welche Windows-Versionen werden unterstützt?", "¿Qué versiones de Windows son compatibles?");
  add("Windows 10 and Windows 11 are supported.", "Windows 10 et Windows 11 sont pris en charge.", "Windows 10 und Windows 11 werden unterstützt.", "Es compatible con Windows 10 y Windows 11.");
  add("Handball Analyzer FAQ", "FAQ de Handball Analyzer", "Häufige Fragen zu Handball Analyzer", "Preguntas frecuentes sobre Handball Analyzer");

  add("Try one match free on iPad", "Essayez un match gratuitement sur iPad", "Ein Spiel kostenlos auf dem iPad testen", "Prueba un partido gratis en iPad");
  add("Watch the 30-second demo", "Voir la démo de 30 secondes", "30-Sekunden-Demo ansehen", "Ver la demo de 30 segundos");
  add("From shot entry to the shot map", "De la saisie du tir à la carte des tirs", "Von der Wurferfassung zur Wurfkarte", "Del registro a la visualización de los lanzamientos");
  add("See the real iPad screen in 30 seconds. Match data in the demo is fictional.", "Découvrez l’écran de l’iPad en 30 secondes. Les données de match de la démo sont fictives.", "Die iPad-Ansicht in 30 Sekunden. Die Spieldaten in der Demo sind fiktiv.", "Descubre la pantalla del iPad en 30 segundos. Los datos del partido son ficticios.");
  add("This video has English text and no sound.", "La vidéo comporte du texte en anglais et n’a pas de son.", "Das Video enthält englische Texte und keinen Ton.", "El vídeo tiene texto en inglés y no tiene sonido.");
  add("Record handball matches and analyze teams, players and goalkeepers as you play. Start by saving one match free on iPad or iPhone.", "Enregistrez les actions de handball et analysez les équipes, les joueurs et les gardiens pendant le match. Enregistrez un premier match gratuitement sur iPad ou iPhone.", "Erfassen Sie Handballspiele und analysieren Sie Teams, Spieler und Torhüter während des Spiels. Speichern Sie ein Spiel kostenlos auf dem iPad oder iPhone.", "Registra partidos de balonmano y analiza equipos, jugadores y porteros durante el encuentro. Guarda un primer partido gratis en iPad o iPhone.");

  add("Handball Analyzer brings live match recording, team and player analysis, goalkeeper analysis and PDF reports together in one app for Windows, Mac, iPad and iPhone.", "Handball Analyzer réunit la saisie en direct, l’analyse des équipes, des joueurs et des gardiens, ainsi que les rapports PDF sur Windows, Mac, iPad et iPhone.", "Handball Analyzer vereint Live-Spielerfassung, Team-, Spieler- und Torhüteranalyse sowie PDF-Berichte auf Windows, Mac, iPad und iPhone.", "Handball Analyzer reúne el registro en directo, el análisis de equipos, jugadores y porteros y los informes PDF en Windows, Mac, iPad y iPhone.");
  add("FREE includes match recording and the main analysis tools. PRO removes the match limit and enables PDF file saving. With FREE, delete the saved match before adding another.", "FREE permet de saisir un match, de l’analyser et de consulter les rapports. Pour saisir un autre match avec FREE, supprimez d’abord le match enregistré. PRO permet de conserver plusieurs matchs et d’exporter les PDF.", "Mit FREE kannst du ein Spiel erfassen und auswerten. Wenn du ein weiteres Spiel erfassen willst, lösche zuerst das gespeicherte Spiel. Mit PRO kannst du mehrere Spiele behalten und Berichte als PDF exportieren.", "Con FREE puedes registrar y analizar un partido. Para registrar otro con FREE, elimina primero el que has guardado. Con PRO puedes conservar varios partidos y exportar informes en PDF.");
  add("The Mac and iPad purchase screens list one saved match and PDF preview for FREE, and unlimited saved matches and PDF export for PRO. The table details the Windows plan features.", "Sur Mac et iPad, FREE comprend un match enregistré et l’aperçu des PDF. PRO comprend un nombre illimité de matchs enregistrés et l’export PDF. Le tableau détaille les fonctions sur Windows.", "Auf Mac und iPad enthält FREE ein gespeichertes Spiel und die PDF-Vorschau. PRO umfasst unbegrenzt viele gespeicherte Spiele und den PDF-Export. Die Tabelle zeigt die Funktionen unter Windows.", "En Mac y iPad, FREE incluye un partido guardado y la vista previa de PDF. PRO incluye partidos guardados ilimitados y exportación a PDF. La tabla detalla las funciones de Windows.");
  add("Install free from the store for your device and start with one saved match.", "Installez l’application gratuitement depuis la boutique de votre appareil, puis enregistrez un premier match.", "Installiere die App kostenlos aus dem Store für dein Gerät und speichere dein erstes Spiel.", "Instala la aplicación gratis desde la tienda de tu dispositivo y empieza guardando un partido.");
  add("Subscribe through Plans & Purchase in the app, using the store for your platform.", "Abonnez-vous dans « Plans & Purchase » depuis l’application. L’achat passe par la boutique de votre appareil.", "Das Abo findest du in der App unter „Plans & Purchase“. Der Kauf läuft über den Store für dein Gerät.", "Suscríbete desde «Plans & Purchase» en la aplicación. La compra se realiza en la tienda de tu dispositivo.");
  add("JPY 5,000 / month in Japan", "5 000 JPY par mois au Japon", "5.000 JPY pro Monat in Japan", "5.000 JPY al mes en Japón");
  add("Sample match report (PDF, English)", "Exemple de rapport de match (PDF en anglais)", "Beispiel für einen Spielbericht (PDF auf Englisch)", "Informe de partido de ejemplo (PDF en inglés)");

  add("Sample match report (PDF)", "Exemple de rapport de match (PDF)", "Beispiel für einen Spielbericht (PDF)", "Informe de partido de ejemplo (PDF)");

  add("Record your first match", "Enregistrez votre premier match", "Erfasse dein erstes Spiel", "Registra tu primer partido");
  add("The free plan lets you save one match. Start by recording one shot and finding it in Analysis.", "La formule gratuite permet de conserver un match. Saisissez un premier tir et vérifiez qu’il apparaît dans l’analyse.", "Mit dem kostenlosen Tarif kannst du ein Spiel speichern. Erfasse zunächst einen Wurf und prüfe ihn in der Analyse.", "El plan gratuito permite guardar un partido. Empieza registrando un lanzamiento y comprueba que aparece en el análisis.");
  add("Set up the match", "Préparez le match", "Lege das Spiel an", "Prepara el partido");
  add("On a fresh install, add your team in “Teams” and add players, including a goalkeeper, in “Players”. Open “New match”, enter both teams and choose “Start match”. Check your lineup on the roster screen and save it to open match recording.", "Lors de la première utilisation, ajoutez votre équipe dans « Teams », puis vos joueurs, dont un gardien, dans « Players ». Ouvrez « New match », renseignez les deux équipes et choisissez « Start match ». Vérifiez et enregistrez la composition pour accéder à la saisie.", "Lege bei der ersten Nutzung unter „Teams“ dein Team an und füge unter „Players“ Feldspieler und einen Torhüter hinzu. Öffne „New match“, gib beide Teams ein und tippe auf „Start match“. Prüfe die Aufstellung und speichere sie, um die Spielaufzeichnung zu öffnen.", "La primera vez, añade tu equipo en «Teams» y registra a los jugadores, incluido un portero, en «Players». Abre «New match», introduce ambos equipos y toca «Start match». Revisa y guarda la alineación para abrir la pantalla de registro.");
  add("Record one shot", "Saisissez un premier tir", "Erfasse einen Wurf", "Registra un lanzamiento");
  add("For a test goal, select a player, tap “7m”, choose a target zone in the goal and tap “Goal”. If asked to start the clock, choose “Start clock and record”.", "Pour saisir un but d’essai, sélectionnez un joueur, touchez « 7m », choisissez une zone de la cage, puis touchez « Goal ». Si l’application vous demande de lancer le chrono, choisissez « Start clock and record ».", "Wähle für ein Testtor einen Spieler aus, tippe auf „7m“, wähle eine Zone im Tor und tippe auf „Goal“. Falls die App nach der Spieluhr fragt, wähle „Start clock and record“.", "Para registrar un gol de prueba, selecciona a un jugador, toca «7m», elige una zona de la portería y toca «Goal». Si se te pide iniciar el reloj, elige «Start clock and record».");
  add("Check the analysis and finish the match", "Vérifiez l’analyse et terminez le match", "Prüfe die Analyse und beende das Spiel", "Comprueba el análisis y finaliza el partido");
  add("Open “Analysis” to check that the shot and goal appear in the attack statistics. Return to match recording, choose “End match” and confirm. The free plan can keep one saved match.", "Ouvrez « Analysis » et vérifiez que le tir et le but figurent dans les statistiques d’attaque. Revenez à la saisie, choisissez « End match » et confirmez. La formule gratuite permet de conserver un match.", "Öffne „Analysis“ und prüfe, ob der Wurf und das Tor in der Angriffsstatistik erscheinen. Gehe zurück zur Spielaufzeichnung, tippe auf „End match“ und bestätige. Im kostenlosen Tarif kannst du ein gespeichertes Spiel behalten.", "Abre «Analysis» y comprueba que el lanzamiento y el gol aparezcan en las estadísticas de ataque. Vuelve al registro, toca «End match» y confirma. El plan gratuito permite conservar un partido guardado.");
  add("Get help with match setup", "Besoin d’aide pour préparer le match ?", "Hilfe beim Anlegen eines Spiels", "Ayuda para preparar el partido");

  add("Choose your device", "Choisissez votre appareil", "Wähle dein Gerät", "Elige tu dispositivo");
  add("Windows 10 or 11 · macOS 12.0 or later · iPadOS 15.0 or later · iOS 15.0 or later.", "Windows 10 ou 11 · macOS 12.0 ou ultérieur · iPadOS 15.0 ou ultérieur · iOS 15.0 ou ultérieur.", "Windows 10 oder 11 · ab macOS 12.0 · ab iPadOS 15.0 · ab iOS 15.0.", "Windows 10 u 11 · macOS 12.0 o posterior · iPadOS 15.0 o posterior · iOS 15.0 o posterior.");
  add("Check your local store for the latest version and availability on your device.", "Consultez la boutique de votre pays pour connaître la dernière version disponible sur votre appareil.", "Die neueste Version und die Verfügbarkeit für dein Gerät findest du im Store für dein Land.", "Consulta la tienda de tu país para ver la última versión disponible para tu dispositivo.");
  add("The screenshots in this section are from the Mac and iPad apps. The iPad demo above is recorded on iPad. The feature screenshots and courtside videos below show the Windows app.", "Les captures de cette section proviennent des applications Mac et iPad. La démo ci-dessus a été enregistrée sur iPad. Les captures de fonctionnalités et les vidéos au bord du terrain ci-dessous montrent la version Windows.", "Die Bildschirmfotos in diesem Abschnitt stammen aus der Mac- und iPad-App. Die Demo oben wurde auf dem iPad aufgenommen. Die Funktionsbilder und die Videos vom Spielfeldrand weiter unten zeigen die Windows-Version.", "Las capturas de esta sección corresponden a las apps de Mac y iPad. La demostración de arriba se grabó en un iPad. Las capturas de funciones y los vídeos a pie de pista de abajo muestran la versión de Windows.");
  add("App display languages", "Langues de l’application", "Anzeigesprachen der App", "Idiomas de la aplicación");
  add("In the app, open Settings → Language to choose English or Japanese. If the app opens in Japanese, select 設定 → 言語 → 英語 for English. This website is also available in German, French and Spanish.", "Dans l’application, ouvrez Settings → Language pour choisir l’anglais ou le japonais. Si l’application s’ouvre en japonais, choisissez 設定 → 言語 → 英語 pour passer à l’anglais. Ce site est également disponible en français, en allemand et en espagnol.", "Öffne in der App Settings → Language, um Englisch oder Japanisch auszuwählen. Wenn die App auf Japanisch startet, wechsle über 設定 → 言語 → 英語 zu Englisch. Die Website gibt es auch auf Deutsch, Französisch und Spanisch.", "En la aplicación, abre Settings → Language para elegir inglés o japonés. Si se abre en japonés, selecciona 設定 → 言語 → 英語 para cambiar a inglés. Este sitio también está disponible en español, alemán y francés.");

  const translateText = (root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const source = node.nodeValue.trim();
      const translated = dictionary[source]?.[language];
      if (translated) node.nodeValue = node.nodeValue.replace(source, translated);
    });
  };

  translateText(document.body);
  document.documentElement.lang = language;
  const labels = { fr: "Choisir la langue", de: "Sprache auswählen", es: "Elegir idioma" };
  document.querySelectorAll("[data-language-picker]").forEach((select) => select.setAttribute("aria-label", labels[language]));

  const productTitles = {
    fr: "Handball Analyzer | Analyse de match de handball pour Windows, Mac et iPad | nunoken",
    de: "Handball Analyzer | Handball-Spielanalyse für Windows, Mac und iPad | nunoken",
    es: "Handball Analyzer | Análisis de balonmano para Windows, Mac y iPad | nunoken"
  };
  const homeTitles = {
    fr: "nunoken — Jeux et analyse de handball",
    de: "nunoken — Handballspiele und Spielanalyse",
    es: "nunoken — Juegos y análisis de balonmano"
  };
  if (document.body.classList.contains("support-page")) {
    document.title = `${dictionary["Handball Analyzer support"][language]} | nunoken`;
    return;
  }
  document.title = document.body.classList.contains("product-page") ? productTitles[language] : homeTitles[language];
})();

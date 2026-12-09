/* ==========================================================================
   LifeDistrict Roleplay – Regelwerk (Datenquelle)
   --------------------------------------------------------------------------
   Hier werden ALLE Regeln gepflegt. Die Seite regelwerk.html baut sich
   automatisch daraus auf (Inhaltsverzeichnis, Suche, Direktlinks).

   Aufbau:  books -> sections (§) -> rules (Absätze)
   Jede Regel:  { n: "1.1", t: "Titel", h: "HTML-Text" }
   Erlaubtes HTML im Feld h: <p>, <ul>, <ol>, <li>, <strong>, <em>, <table> …
   Bei jeder Änderung bitte VERSION und STAND unten anpassen.
   ========================================================================== */

window.LD_RULES = {
  version: "1.0",
  stand: "09.12.2026",

  books: [
    /* ===================================================================== */
    {
      id: "allgemein",
      title: "Allgemeines Regelwerk",
      short: "Allgemein",
      intro:
        "Dieses Regelwerk gilt für alle Spielerinnen und Spieler auf LifeDistrict Roleplay sowie auf allen zugehörigen Plattformen (Discord, Website). Es bildet die Grundlage für ein faires, respektvolles und realistisches Roleplay.",
      sections: [
        {
          id: "a1",
          num: "§ 1",
          title: "Geltungsbereich & Grundsätze",
          rules: [
            { n: "1.1", t: "Geltungsbereich", h: "<p>Mit dem Betreten des Servers oder des Discords erkennt jede Person dieses Regelwerk sowie das Fraktions- und das Streamer-Regelwerk verbindlich an. Unkenntnis der Regeln schützt nicht vor Sanktionen.</p>" },
            { n: "1.2", t: "Goldene Regel", h: "<p>Behandle andere so, wie du selbst behandelt werden möchtest. Respekt, Fairness und gemeinsamer Spielspaß stehen über dem eigenen Gewinn in einer Situation.</p>" },
            { n: "1.3", t: "Sinn der Regeln & Grauzonen", h: "<p>Maßgeblich ist der Sinn einer Regel, nicht ihr reiner Wortlaut. Das bewusste Ausnutzen von Lücken oder Grauzonen zum eigenen Vorteil ist untersagt, auch wenn kein Paragraph den konkreten Fall ausdrücklich regelt.</p>" },
            { n: "1.4", t: "Entscheidungen des Teams", h: "<p>Das Team kann in begründeten Einzelfällen vom Regelwerk abweichen. Entscheidungen des Teams sind zu respektieren; Einwände werden ausschließlich sachlich über ein Ticket vorgebracht.</p>" },
            { n: "1.5", t: "Änderungen", h: "<p>Die Projektleitung kann das Regelwerk jederzeit ändern. Änderungen werden im Discord angekündigt und gelten ab Veröffentlichung. Es gilt stets die aktuelle Fassung auf dieser Website.</p>" }
          ]
        },
        {
          id: "a2",
          num: "§ 2",
          title: "Allgemeine Verhaltensregeln",
          rules: [
            { n: "2.1", t: "Mindestalter", h: "<p>Das Mindestalter beträgt <strong>18 Jahre</strong>. Jüngere Personen können nach erfolgreicher Reifeprüfung durch das Team zugelassen werden. Das Team kann jederzeit einen Altersnachweis verlangen.</p>" },
            { n: "2.2", t: "Respekt & Diskriminierung", h: "<p>Beleidigungen außerhalb des Roleplays, Diskriminierung jeglicher Art, Hetze, extremistische oder verfassungsfeindliche Inhalte, Symbole und Namen sind verboten. Ingame-Beleidigungen bleiben im Rahmen des Roleplays und dürfen niemals die reale Person treffen.</p>" },
            { n: "2.3", t: "Verbotene Inhalte", h: "<p>Das Ausspielen sexueller Gewalt ist ausnahmslos verboten, auch bei beidseitigem Einverständnis. Gleiches gilt für Folter-RP mit übermäßiger Gewaltdarstellung sowie für Inhalte, die Minderjährige betreffen.</p>" },
            { n: "2.4", t: "Trennung von IC & OOC", h: "<p>Ingame (IC) und Out-of-Character (OOC) sind strikt zu trennen. Konflikte aus dem Roleplay werden nicht in den Discord oder ins reale Leben getragen – und umgekehrt.</p>" },
            { n: "2.5", t: "Accounts", h: "<p>Jeder Account ist persönlich. Das Teilen, Verleihen, Verkaufen oder gemeinsame Nutzen von Accounts ist verboten. Für alle Handlungen auf einem Account haftet dessen Inhaber.</p>" },
            { n: "2.6", t: "Echtgeldhandel", h: "<p>Der Handel mit Ingame-Gütern (Geld, Fahrzeuge, Immobilien, Items, Accounts) gegen Echtgeld oder echte Gegenleistungen führt zum <strong>permanenten Ausschluss</strong> aller Beteiligten.</p>" },
            { n: "2.7", t: "Schenkungen", h: "<p>Schenkungen von Geld, Fahrzeugen oder Gegenständen sind nur in einem Umfang erlaubt, der im Verhältnis zum Besitz des Empfängers steht und sich im Roleplay begründen lässt. Das „Pushen“ neuer Charaktere ist untersagt.</p>" }
          ]
        },
        {
          id: "a3",
          num: "§ 3",
          title: "Technik, Cheats & Modifikationen",
          rules: [
            { n: "3.1", t: "Cheats & Drittsoftware", h: "<p>Cheats, Hacks, Mod-Menüs, Makros und jede Software, die einen spielerischen Vorteil verschafft, führen zum <strong>permanenten Ausschluss</strong>. Bereits der Besitz bzw. das Laufenlassen solcher Software auf dem System während des Spielens genügt.</p>" },
            { n: "3.2", t: "Bugs & Exploits", h: "<p>Das Ausnutzen von Fehlern (Bugusing, Duplizieren, Glitches) ist verboten. Gefundene Fehler sind umgehend per Ticket zu melden. Wer einen Fehler meldet und nicht ausnutzt, wird nicht sanktioniert.</p>" },
            { n: "3.3", t: "Grafik- & Client-Mods", h: "<p>Erlaubt sind ausschließlich die vom Team freigegebenen Grafikmodifikationen. Mods, die Sichtweite, Vegetation, Schatten oder Hitboxen zum eigenen Vorteil verändern, sind verboten.</p>" }
          ]
        },
        {
          id: "a4",
          num: "§ 4",
          title: "Kommunikation",
          rules: [
            { n: "4.1", t: "Voice-Plugin", h: "<p>Während des Aufenthalts auf dem Server ist das vorgegebene Voice-Plugin durchgehend zu nutzen. Ein funktionierendes Mikrofon ist Pflicht. Das Spielen ohne aktive Sprachverbindung ist nicht gestattet.</p>" },
            { n: "4.2", t: "Namensgleichheit", h: "<p>Der Name auf dem LifeDistrict-Discord muss den Namen des aktuell gespielten Charakters enthalten, damit Spieler im Support eindeutig zugeordnet werden können.</p>" },
            { n: "4.3", t: "Erreichbarkeit", h: "<p>Wer aktiv auf dem Server spielt, muss im Discord für das Team erreichbar sein.</p>" },
            { n: "4.4", t: "Soundboards & Störgeräusche", h: "<p>Soundboards, Stimmverzerrer und das Abspielen von Musik über den Voice-Chat sind verboten, sofern sie nicht ausdrücklich durch das Team freigegeben wurden.</p>" },
            { n: "4.5", t: "Kontakt zum Team", h: "<p>Supportanliegen werden ausschließlich über das Ticketsystem bearbeitet. Teammitglieder dürfen nicht per Privatnachricht zu Supportfällen angeschrieben werden.</p>" }
          ]
        },
        {
          id: "a5",
          num: "§ 5",
          title: "Aufnahmen & Streaming",
          rules: [
            { n: "5.1", t: "Streaming-Genehmigung", h: "<p>Das Streamen von LifeDistrict ist nur mit vorheriger Genehmigung erlaubt. Es gilt zusätzlich das Streamer-Regelwerk.</p>" },
            { n: "5.2", t: "Aufnahmen empfohlen", h: "<p>Allen Spielern wird dringend empfohlen, ihr Spielgeschehen aufzuzeichnen (z. B. per Clip-Funktion). Ohne Beweise kann der Support nicht zugunsten einer Partei entscheiden (siehe § 16).</p>" },
            { n: "5.3", t: "Supportgespräche", h: "<p>Supportgespräche dürfen weder aufgezeichnet noch gestreamt werden. Das Team darf Supportgespräche zur Qualitätssicherung und Beweissicherung aufzeichnen; die Aufnahmen werden gemäß DSGVO gelöscht, sobald sie nicht mehr benötigt werden.</p>" }
          ]
        },
        {
          id: "a6",
          num: "§ 6",
          title: "Roleplay-Grundregeln",
          rules: [
            { n: "6.1", t: "Wertschätzung des Lebens (Fear-RP)", h: "<p>Jeder Charakter muss sein Leben wertschätzen. Bei Bedrohung mit einer Waffe ist realistisch zu reagieren; das Ziehen einer eigenen Waffe in einer aussichtslosen Lage, absichtliche Selbstverletzung oder Selbstmord zur Flucht aus einer Situation sind verboten.</p>" },
            { n: "6.2", t: "Metagaming", h: "<p>Informationen, die nicht im Roleplay erlangt wurden (Discord, Streams, Telefonate außerhalb des Spiels, UI-Anzeigen usw.), dürfen im Spiel nicht verwendet werden. Das Ansehen von Streams anderer Spieler während des eigenen Spielens ist verboten.</p>" },
            { n: "6.3", t: "Powergaming", h: "<p>Unrealistische Handlungen, das Aufzwingen von Roleplay ohne Reaktionsmöglichkeit für andere sowie das Ausnutzen von Spielmechaniken entgegen der Realität sind verboten.</p>" },
            { n: "6.4", t: "RDM & VDM", h: "<p>Das grundlose Töten oder Verletzen anderer Spieler (Random Deathmatch) sowie das absichtliche Anfahren bzw. Überfahren (Vehicle Deathmatch) sind verboten.</p>" },
            { n: "6.5", t: "Fail-RP", h: "<p>Handlungen, die im realen Leben so nicht möglich oder völlig unrealistisch wären, sind zu unterlassen (z. B. Weiterkämpfen mit tödlichen Verletzungen, Stunts mit Sportwagen im Gelände).</p>" },
            { n: "6.6", t: "Combatlog & RP-Flucht", h: "<p>Das Verlassen des Spiels, um einer laufenden RP-Situation zu entgehen, ist verboten. Gleiches gilt für OOC-Gespräche, das Androhen von Support oder das Abbrechen einer Situation ohne triftigen Grund. Bei einem Absturz ist unverzüglich zurückzukehren und die Situation fortzuführen.</p>" },
            { n: "6.7", t: "Bait & Provokation", h: "<p>Das gezielte Provozieren von Beamten (Cop-Baiting) oder Fraktionen (Gang-Baiting) ohne RP-Hintergrund, nur um eine Verfolgung oder ein Gefecht auszulösen, ist verboten.</p>" },
            { n: "6.8", t: "Hunting", h: "<p>Das gezielte, wiederholte Verfolgen oder Auflauern einer Person ohne ausreichenden RP-Grund ist verboten.</p>" },
            { n: "6.9", t: "Paycheck-Farming", h: "<p>Das Abwarten von Gehaltszahlungen im Dienst ohne aktive Teilnahme am Roleplay (AFK im Dienst) ist verboten.</p>" },
            { n: "6.10", t: "Tiere", h: "<p>Haustiere und Tiere sind zu schützen. Eine Verletzung ist nur zulässig, wenn das Tier zuerst angreift.</p>" }
          ]
        },
        {
          id: "a7",
          num: "§ 7",
          title: "Bewusstlosigkeit, Krankenhaus & Restarts",
          rules: [
            { n: "7.1", t: "Erinnerung", h: "<p>Nach einer Bewusstlosigkeit erinnert sich der Charakter an alle Geschehnisse bis zum Zeitpunkt der Bewusstlosigkeit. Während der Bewusstlosigkeit darf weder gesprochen noch aktiv ins Geschehen eingegriffen werden.</p>" },
            { n: "7.2", t: "Rückkehrverbot", h: "<p>Wer im Krankenhaus aufwacht oder respawnt, darf <strong>30 Minuten</strong> lang nicht an den Ort der vorherigen Situation zurückkehren und nicht erneut in diese eingreifen.</p>" },
            { n: "7.3", t: "Server-Restart", h: "<p>Wird eine laufende Situation durch einen Restart unterbrochen, müssen alle Beteiligten innerhalb von <strong>10 Minuten</strong> an den Ort zurückkehren und die Situation fortsetzen.</p>" },
            { n: "7.4", t: "Keine Großaktionen vor Restarts", h: "<p>In den letzten <strong>30 Minuten</strong> vor einem geplanten Restart dürfen keine großen RP-Aktionen (Raubüberfälle, Geiselnahmen, Gefechte, Razzien) begonnen werden.</p>" },
            { n: "7.5", t: "KI-Medic", h: "<p>Der KI-Medic darf während eines aktiven Schusswechsels oder einer laufenden RP-Situation nicht genutzt werden.</p>" }
          ]
        },
        {
          id: "a8",
          num: "§ 8",
          title: "Waffengebrauch & Schussankündigung",
          rules: [
            { n: "8.1", t: "Grundsatz", h: "<p>Waffen sind das letzte Mittel. Konflikte sollen vorrangig durch Roleplay gelöst werden. Tägliche, sinnlose Schießereien ohne RP-Hintergrund werden sanktioniert.</p>" },
            { n: "8.2", t: "Schussankündigung", h: "<p>Bevor auf eine Person geschossen wird, muss eine eindeutige, verbale Ankündigung erfolgen. Diese enthält:</p><ul><li>eine klare <strong>Forderung</strong> (z. B. „Hände hoch!“),</li><li>die <strong>Konsequenz</strong> bei Nichtbefolgung,</li><li>eine Reaktionszeit von mindestens <strong>5 Sekunden</strong>.</li></ul><p>Die Ankündigung gilt für alle Beteiligten der Situation <strong>15 Minuten</strong> lang.</p>" },
            { n: "8.3", t: "Ausnahmen", h: "<p>Wer selbst angegriffen wird, darf sich ohne Ankündigung verteidigen. Weitere Ausnahmen (eigenes Anwesen, Krieg) regelt das Fraktionsregelwerk.</p>" },
            { n: "8.4", t: "Kein Nachschießen", h: "<p>Auf bereits bewusstlose Personen darf nicht weiter geschossen werden. Das Stabilisieren einer Person, um sie anschließend erneut auszuschalten oder verbluten zu lassen, ist verboten.</p>" },
            { n: "8.5", t: "Schießen aus Fahrzeugen", h: "<p>Das Schießen aus fahrenden Fahrzeugen ist verboten. Ausgenommen ist ausschließlich der Drive-By gemäß Fraktionsregelwerk.</p>" }
          ]
        },
        {
          id: "a9",
          num: "§ 9",
          title: "Maskierung & Erkennbarkeit",
          rules: [
            { n: "9.1", t: "Vollmaskierung", h: "<p>Eine Person gilt nur dann als unerkennbar, wenn das Gesicht vollständig verdeckt ist (Maske, Sturmhaube). Bandana, Sonnenbrille oder Cap allein genügen nicht.</p>" },
            { n: "9.2", t: "Erkennungsmerkmale", h: "<p>Stimme, auffällige Kleidung, Tattoos und Fahrzeuge dürfen trotz Maskierung als Indiz im Roleplay genutzt werden, nicht jedoch Namensanzeigen oder andere OOC-Informationen.</p>" }
          ]
        },
        {
          id: "a10",
          num: "§ 10",
          title: "Safezones",
          rules: [
            { n: "10.1", t: "Gewaltverbot", h: "<p>In Safezones ist jede Form von Gewalt verboten, einschließlich Raub, Erpressung, Entführung und Fahrzeugdiebstahl.</p>" },
            { n: "10.2", t: "Safezones", h: "<p>Als Safezones gelten insbesondere:</p><ul><li>Krankenhäuser und Gelände des LSMD</li><li>Spawn- und Einreisebereich</li><li>Arcade-Halle</li><li>weitere vom Team ausgewiesene Bereiche</li></ul>" },
            { n: "10.3", t: "Aufheben der Safezone", h: "<p>Verlagert sich eine bereits laufende RP-Situation in eine Safezone, verliert diese für die Beteiligten ihre Schutzwirkung. Safezones dürfen nicht als Fluchtort genutzt werden.</p>" },
            { n: "10.4", t: "Abcampen", h: "<p>Das Auflauern von Personen vor oder in der Nähe einer Safezone ist verboten.</p>" }
          ]
        },
        {
          id: "a11",
          num: "§ 11",
          title: "Illegale Aktivitäten",
          rules: [
            {
              n: "11.1", t: "Raubüberfälle",
              h: "<p>Für Raubüberfälle gelten folgende Voraussetzungen. Die Anzahl der Beamten bezieht sich auf LSPD und LSSD im Dienst.</p>" +
                "<div class='table-wrap'><table><thead><tr><th>Ziel</th><th>Beamte im Dienst (min.)</th><th>Geiseln (max.)</th></tr></thead><tbody>" +
                "<tr><td>Ladenraub (Shop)</td><td>2</td><td>3</td></tr>" +
                "<tr><td>Juwelier</td><td>5</td><td>5</td></tr>" +
                "<tr><td>Bank</td><td>10</td><td>10</td></tr>" +
                "<tr><td>Geiselnahme eines Beamten</td><td>4</td><td>–</td></tr>" +
                "<tr><td>Stürmung PD-/SD-Hauptquartier</td><td>6</td><td>–</td></tr>" +
                "</tbody></table></div>"
            },
            { n: "11.2", t: "Zeitabstände & Limits", h: "<ul><li>Zwischen zwei Laden- bzw. Juwelierüberfällen müssen serverweit mindestens <strong>30 Minuten</strong> liegen.</li><li>Jede illegale Fraktion darf höchstens <strong>5 Raubüberfälle innerhalb von 24 Stunden</strong> durchführen.</li><li>Überfälle auf Polizeidienststellen sind verboten, wenn <strong>4 oder weniger</strong> Beamte im Dienst sind.</li></ul>" },
            { n: "11.3", t: "Geiseln", h: "<p>Ein Ladenraub erfordert eine Geisel (Spieler oder NPC-Verkäufer). Fake-Geiseln – also abgesprochene Geiseln aus den eigenen Reihen oder befreundeten Gruppen – sind verboten.</p>" },
            {
              n: "11.4", t: "Lösegeld",
              h: "<p>Lösegeldforderungen müssen verhältnismäßig sein und dürfen folgende Obergrenzen nicht überschreiten:</p>" +
                "<div class='table-wrap'><table><thead><tr><th>Geisel</th><th>Höchstbetrag</th></tr></thead><tbody>" +
                "<tr><td>Zivilperson</td><td>$ 20.000</td></tr>" +
                "<tr><td>Staatsbedienstete</td><td>$ 25.000</td></tr>" +
                "<tr><td>Bürgermeister / Behördenleitung</td><td>$ 50.000</td></tr>" +
                "</tbody></table></div>"
            },
            { n: "11.5", t: "OOC-Informationen", h: "<p>Die Anzahl der Beamten im Dienst ist eine OOC-Information. Sie dient nur der Prüfung der Voraussetzungen und darf im Roleplay nicht verwendet werden.</p>" },
            { n: "11.6", t: "Ausrauben (50-%-Regel)", h: "<p>Beim Ausrauben einer Person bzw. eines Fahrzeugs müssen mindestens <strong>50 %</strong> des Bargelds, der Lebensmittel und des Kofferrauminhalts beim Opfer verbleiben. Waffen und Munition sind hiervon ausgenommen und dürfen vollständig abgenommen werden.</p>" },
            { n: "11.7", t: "Graffiti", h: "<p>Graffiti müssen einen RP-Bezug haben. Beleidigende, diskriminierende oder OOC-Inhalte, Spam sowie das massenhafte Zusprühen eines Gebiets sind verboten. Graffiti werden ausschließlich im eigenen bzw. umkämpften Gebiet angebracht.</p>" }
          ]
        },
        {
          id: "a12",
          num: "§ 12",
          title: "Charaktertod & RP-Tod",
          rules: [
            { n: "12.1", t: "Charaktertod (CK)", h: "<p>Ein Charaktertod beendet die Geschichte eines Charakters endgültig. Er muss vorab mit einer nachvollziehbaren RP-Begründung beim Support beantragt und genehmigt werden. Mit dem Charaktertod gehen sämtlicher Besitz und alle Fortschritte des Charakters verloren.</p>" },
            { n: "12.2", t: "RP-Tod", h: "<p>Ein RP-Tod muss realistisch ausgespielt und vollständig per Video dokumentiert werden. Die Aufnahme wird nach Prüfung durch das Team gelöscht.</p>" },
            { n: "12.3", t: "Explosions- und Verbrennungstod", h: "<p>Bei Tod durch Explosion oder Verbrennung entscheidet ein Arzt des LSMD, ob der Tod festzustellen ist.</p>" }
          ]
        },
        {
          id: "a13",
          num: "§ 13",
          title: "Fahrzeuge & Straßenverkehr",
          rules: [
            { n: "13.1", t: "Rammen", h: "<p>Fahrzeuge dürfen nur mit einer klaren RP-Begründung und in angemessenem Maß gerammt werden (z. B. zum Stoppen eines Fluchtfahrzeugs). Das Rammen von Personen ist VDM.</p>" },
            { n: "13.2", t: "Personen tragen & Sitzplätze", h: "<p>Personen dürfen während der Fahrt nicht per Trage-Animation (/carry) transportiert werden. Jede transportierte Person – auch getragene oder gefesselte – belegt einen regulären Sitzplatz.</p>" },
            { n: "13.3", t: "Gelände", h: "<p>Außerhalb befestigter, auf der Minimap eingezeichneter Straßen dürfen ausschließlich geländetaugliche Fahrzeuge fahren.</p>" },
            { n: "13.4", t: "Beschädigte Fahrzeuge", h: "<p>Mit platten oder zerstörten Reifen sowie mit schwer beschädigten Fahrzeugen darf nicht weitergefahren werden.</p>" },
            { n: "13.5", t: "Staatsfahrzeuge", h: "<p>Fahrzeuge von LSPD, LSSD und LSMD dürfen nur mit triftigem RP-Grund gestohlen werden. Das Tunen gestohlener Staatsfahrzeuge ist verboten.</p>" },
            { n: "13.6", t: "Einparken & Wegfahrsperren", h: "<p>Während einer Verfolgung oder eines Überfalls sowie <strong>30 Minuten</strong> danach dürfen Fahrzeuge nicht in eine Garage eingeparkt werden. Fahrzeuge mit Parkkralle dürfen nicht eingeparkt werden.</p>" },
            { n: "13.7", t: "Luftfahrzeuge", h: "<p>Aus einem fliegenden Helikopter dürfen keine Notrufe bzw. Dispatches abgesetzt werden.</p>" }
          ]
        },
        {
          id: "a14",
          num: "§ 14",
          title: "Medic-RP",
          rules: [
            { n: "14.1", t: "Realistische Behandlung", h: "<p>Verletzungen sind realistisch auszuspielen. Eine Person kann nicht unbegrenzt wiederbelebt werden; der Arzt entscheidet über die Behandlung.</p>" },
            { n: "14.2", t: "Schutz des Rettungsdienstes", h: "<p>Mitglieder des LSMD sind Respektspersonen und genießen besonderen Schutz. Dieser Schutz entfällt, wenn sie selbst – auch verbal – als Aggressor auftreten.</p>" },
            { n: "14.3", t: "Behandlungsverweigerung", h: "<p>Medics dürfen eine Behandlung aus begründetem Anlass verweigern, z. B. wenn ihre eigene Sicherheit gefährdet ist.</p>" }
          ]
        },
        {
          id: "a15",
          num: "§ 15",
          title: "Support & Tickets",
          rules: [
            { n: "15.1", t: "Zeitpunkt", h: "<p>Während einer laufenden RP-Situation kann kein Support gerufen werden. Die Situation ist zunächst zu Ende zu spielen; im Anschluss wird ein Ticket eröffnet.</p>" },
            { n: "15.2", t: "Befangenheit", h: "<p>Teammitglieder, die an einem Fall beteiligt sind oder derselben Fraktion angehören wie eine Partei, dürfen den Fall nicht bearbeiten – es sei denn, alle Parteien stimmen ausdrücklich zu.</p>" },
            { n: "15.3", t: "Ablauf", h: "<p>Sanktionen erfolgen grundsätzlich erst nach einem Supportgespräch oder Ticket. Bei schweren Verstößen, die andere Spieler aktiv beeinträchtigen (z. B. Cheating, massives RDM), kann das Team sofort handeln.</p>" },
            { n: "15.4", t: "Verhalten im Support", h: "<p>Im Support ist sachlich und wahrheitsgemäß zu kommunizieren. Falschaussagen, manipulierte Beweise oder das Beleidigen von Teammitgliedern werden gesondert sanktioniert.</p>" }
          ]
        },
        {
          id: "a16",
          num: "§ 16",
          title: "Beweispflicht",
          rules: [
            { n: "16.1", t: "Nachweis", h: "<p>Wer einen Regelverstoß meldet oder eine Erstattung bzw. Wiederbelebung verlangt, muss diesen belegen. Ohne Beweis erfolgen keine Sanktionen und keine Erstattungen.</p>" },
            { n: "16.2", t: "Anforderungen an Aufnahmen", h: "<ul><li>Die Aufnahme muss die gesamte relevante Situation zeigen – inklusive Vorgeschichte.</li><li>Bild <strong>und</strong> Ton müssen enthalten sein.</li><li>Alle beteiligten Parteien müssen erkennbar sein.</li><li>Geschnittene oder bearbeitete Clips werden nicht anerkannt.</li></ul>" },
            { n: "16.3", t: "Zeugen", h: "<p>Zeugenaussagen ersetzen keinen Videobeweis und werden allein nicht berücksichtigt.</p>" }
          ]
        },
        {
          id: "a17",
          num: "§ 17",
          title: "Sanktionen",
          rules: [
            { n: "17.1", t: "Sanktionsstufen", h: "<p>Je nach Schwere und Wiederholung kann das Team folgende Maßnahmen verhängen:</p><ol><li>Mündliche Ermahnung</li><li>Schriftliche Verwarnung (Warn)</li><li>Entzug von Gegenständen, Geld oder Fahrzeugen</li><li>Zeitlich begrenzter Ausschluss (Timeban)</li><li>Permanenter Ausschluss (Permban)</li></ol>" },
            {
              n: "17.2", t: "Richtwerte",
              h: "<div class='table-wrap'><table><thead><tr><th>Verstoß</th><th>Richtwert (Erstverstoß)</th></tr></thead><tbody>" +
                "<tr><td>Fail-RP, Metagaming, fehlende Schussankündigung</td><td>Verwarnung</td></tr>" +
                "<tr><td>RDM / VDM, Combatlog</td><td>Verwarnung bis Timeban</td></tr>" +
                "<tr><td>Bugusing, Missbrauch von Grauzonen</td><td>Timeban + Entzug</td></tr>" +
                "<tr><td>Diskriminierung, Beleidigung (OOC)</td><td>Timeban bis Permban</td></tr>" +
                "<tr><td>Cheats, Echtgeldhandel, Account-Sharing</td><td>Permban</td></tr>" +
                "</tbody></table></div><p class='muted'>Die Richtwerte dienen der Orientierung. Das Team entscheidet im Einzelfall unter Berücksichtigung der Vorgeschichte.</p>"
            },
            { n: "17.3", t: "Entbannung", h: "<p>Ein Entbannungsantrag kann frühestens 30 Tage nach einem Permban per Ticket gestellt werden. Bei Cheating und Echtgeldhandel ist eine Entbannung ausgeschlossen.</p>" }
          ]
        }
      ]
    },

    /* ===================================================================== */
    {
      id: "fraktionen",
      title: "Fraktions-Regelwerk",
      short: "Fraktionen",
      intro:
        "Dieses Regelwerk ergänzt das Allgemeine Regelwerk und gilt für alle Mitglieder legaler und illegaler Fraktionen. Bei Widersprüchen gehen die speziellen Regelungen dieses Regelwerks vor.",
      sections: [
        {
          id: "f1",
          num: "§ 1",
          title: "Allgemeines",
          rules: [
            { n: "1.1", t: "Rollenbild", h: "<p>Jede Fraktion muss sich entsprechend ihrem Rollenbild verhalten. Fail-RP oder Un-RP-Verhalten einer Fraktion führt zu einem Gespräch mit der Fraktionsverwaltung und kann Verwarnungen nach sich ziehen.</p>" },
            { n: "1.2", t: "Fraktionsverwaltung", h: "<p>Die Fraktionsverwaltung ist für Gründung, Genehmigungen, Konflikte und Sanktionen von Fraktionen zuständig. Konflikte sind zuerst intern bzw. zwischen den Fraktionsleitungen zu klären.</p>" },
            { n: "1.3", t: "Fraktionsverwarnungen", h: "<p>Verstoßen mehrere Mitglieder einer Fraktion gemeinsam gegen die Regeln, erhält die Fraktion eine Fraktionsverwarnung (Frak-Warn). Bei der <strong>dritten</strong> Fraktionsverwarnung wird die Fraktion aufgelöst.</p>" },
            { n: "1.4", t: "Beschwerden", h: "<p>Beschwerden über Fraktionen werden per Ticket eingereicht. Voraussetzungen:</p><ul><li>Die betreffende RP-Situation ist seit mindestens <strong>10 Minuten</strong> beendet.</li><li>Es liegt ein Videobeweis mit Bild und Ton vor.</li></ul>" },
            { n: "1.5", t: "Einheitliches Auftreten", h: "<p>Bei gemeinsamen Aktionen müssen Fraktionsmitglieder einheitliche Kleidung tragen und Fahrzeuge in der Hauptfarbe der Fraktion nutzen. Ab mehr als <strong>3</strong> agierenden Personen ist dies Pflicht. Verstöße führen zu einer Verwarnung.</p>" }
          ]
        },
        {
          id: "f2",
          num: "§ 2",
          title: "Fraktionswechsel & Sperrfristen",
          rules: [
            {
              n: "2.1", t: "Sperrfristen",
              h: "<div class='table-wrap'><table><thead><tr><th>Wechsel</th><th>Sperrfrist</th></tr></thead><tbody>" +
                "<tr><td>Legal → Legal</td><td>5 Tage (120 Stunden)</td></tr>" +
                "<tr><td>Legal ↔ Illegal</td><td>7 Tage (168 Stunden)</td></tr>" +
                "<tr><td>Illegal → Illegal</td><td>7 Tage (168 Stunden)</td></tr>" +
                "</tbody></table></div><p>Die Frist beginnt mit dem Austritt aus der bisherigen Fraktion.</p>"
            },
            { n: "2.2", t: "Verkürzung", h: "<p>Eine Verkürzung ist nur bei triftigem RP-Grund und mit Genehmigung der Fraktionsverwaltung möglich. Einvernehmliche Wechsel zwischen legalen Fraktionen müssen vorab per Ticket von beiden Fraktionsleitungen bestätigt werden.</p>" },
            { n: "2.3", t: "Verstöße", h: "<p>Bei Verstoß wird der Spieler aus der neuen Fraktion entfernt. Der Spieler und die aufnehmende Fraktionsleitung erhalten jeweils eine Verwarnung.</p>" }
          ]
        },
        {
          id: "f3",
          num: "§ 3",
          title: "Staatsfraktionen",
          rules: [
            { n: "3.1", t: "Legale Fraktionen", h: "<p>Als legale Staatsfraktionen gelten:</p><ul><li>Los Santos Police Department (LSPD)</li><li>Los Santos County Sheriff's Department (LSSD)</li><li>Los Santos Medical Department (LSMD)</li><li>United States Army</li><li>Department of Justice (DOJ)</li></ul>" },
            { n: "3.2", t: "Durchsuchungen", h: "<p>Durchsuchungen von Personen, Fahrzeugen und Immobilien erfordern einen nachvollziehbaren, schwerwiegenden Grund.</p>" },
            { n: "3.3", t: "Dienstfahrzeuge", h: "<ul><li>Dienstfahrzeuge dürfen optisch nicht verändert werden; Leistungstuning ist erlaubt.</li><li>Zivile Privatfahrzeuge im Dienst sind ausschließlich Spezialeinheiten vorbehalten.</li><li>Hochleistungsfahrzeuge (z. B. BMW M3, Dodge Charger Hellcat) dürfen nur für Hochgeschwindigkeitsverfolgungen genutzt werden.</li></ul>" },
            { n: "3.4", t: "Bewaffnung", h: "<p>Staatsfraktionen dürfen nur Waffen führen, die regulär für ihre Fraktion erhältlich sind. Schusswaffen dienen der Eigen- und Fremdverteidigung. Gegen unbewaffnete Täter ist vorrangig der Taser einzusetzen.</p>" },
            { n: "3.5", t: "Haftstrafen", h: "<p>Die Höchststrafe beträgt <strong>120 Hafteinheiten</strong>. Bereits verbüßte Untersuchungshaft ist auf die Strafe anzurechnen.</p>" },
            { n: "3.6", t: "Zugangsdaten", h: "<p>Die Weitergabe dienstlicher Zugänge (z. B. MDT, Dispatch, Bossmenü) ist verboten.</p>" }
          ]
        },
        {
          id: "f4",
          num: "§ 4",
          title: "Korruption",
          rules: [
            { n: "4.1", t: "Erlaubter Rahmen", h: "<p>Korruption in Form der Weitergabe von Informationen ist im Roleplay erlaubt. Ausgenommen sind Behördenleitungen (Chiefs) und Inhaber des Bossmenüs – sie dürfen nicht korrupt sein.</p>" },
            { n: "4.2", t: "Verbotene Korruption", h: "<p>Die Weitergabe von Waffen, Munition, Ausrüstung oder Items aus Staatsbeständen (z. B. Reparaturkits, Westen) ist verboten.</p>" },
            { n: "4.3", t: "Folgen", h: "<p>Bei eindeutigen Beweisen kann ein korrupter Beamter von seiner Behörde fristlos entlassen werden.</p>" }
          ]
        },
        {
          id: "f5",
          num: "§ 5",
          title: "Razzien, Stürmungen & Terror-Status",
          rules: [
            { n: "5.1", t: "Razzien auf Routen", h: "<p>Pro Route sind höchstens <strong>zwei Razzien pro Restart</strong> erlaubt. Das Abcampen einer Route im Umkreis von 2 km ist verboten.</p>" },
            { n: "5.2", t: "Razzien auf Anwesen", h: "<ul><li>Razzien auf Anwesen illegaler Fraktionen müssen vorab bei der Fraktionsverwaltung angemeldet werden.</li><li>Eine Razzia muss von einer Führungsperson der Behörde geleitet werden.</li><li>Es dürfen <strong>10–30 %</strong> des Lagerbestands beschlagnahmt werden.</li></ul>" },
            { n: "5.3", t: "Verfolgung in Anwesen", h: "<p>Flüchtige Personen dürfen höchstens <strong>10 Minuten</strong> lang in ein Anwesen verfolgt werden.</p>" },
            { n: "5.4", t: "Terror-Status", h: "<p>Eine Fraktion kann durch die Fraktionsverwaltung als Terrororganisation eingestuft werden. Der Status wird spätestens nach <strong>14 Tagen</strong> überprüft. Während des Terror-Status gilt:</p><ul><li>Mitglieder dürfen jederzeit ohne weiteren Grund kontrolliert werden.</li><li>Bei Geiselnahmen wird nicht verhandelt.</li><li>Die Pflicht zur Schussankündigung bleibt bestehen.</li></ul>" }
          ]
        },
        {
          id: "f6",
          num: "§ 6",
          title: "Rettungsdienst (LSMD)",
          rules: [
            { n: "6.1", t: "Einsatz in Gefahrenlagen", h: "<p>Bei aktivem Schusswechsel oder akuter Lebensgefahr dürfen Medics nicht eingreifen und niemanden wiederbeleben. Der Einsatz beginnt erst, wenn die Lage gesichert ist.</p>" },
            { n: "6.2", t: "Neutralität", h: "<p>Das LSMD ist neutral. Medics dürfen keine Partei in Konflikten ergreifen und keine Informationen aus Einsätzen an Dritte weitergeben.</p>" }
          ]
        },
        {
          id: "f7",
          num: "§ 7",
          title: "Illegale Fraktionen",
          rules: [
            { n: "7.1", t: "Größe", h: "<ul><li>Gründung ab <strong>5</strong> Mitgliedern</li><li>Höchstens <strong>15</strong> Mitglieder</li><li>Höchstens <strong>10</strong> Mitglieder dürfen gleichzeitig in einer Situation agieren</li></ul><p>Verstöße führen zu einer Fraktionsverwarnung.</p>" },
            { n: "7.2", t: "Eigenes Anwesen", h: "<p>Auf dem eigenen Anwesen darf gegenüber unbefugten Eindringlingen ohne Schussankündigung geschossen werden.</p>" },
            { n: "7.3", t: "Waffenkammer", h: "<ul><li>Der gesamte Fraktionsbestand ist in der Waffenkammer zu lagern.</li><li>Das Leeren der Waffenkammer ohne Zustimmung der Fraktionsleitung ist verboten.</li><li>Das Umlagern bei drohender Razzia sowie das Lagern in Privatbesitz zur Umgehung von Razzien ist verboten.</li></ul>" },
            { n: "7.4", t: "Aufbauschutz", h: "<p>Neue Fraktionen können bei der Fraktionsverwaltung einen Aufbauschutz von <strong>5 Tagen</strong> beantragen. Während dieser Zeit darf die Fraktion weder angegriffen werden noch selbst Konflikte beginnen.</p>" }
          ]
        },
        {
          id: "f8",
          num: "§ 8",
          title: "Routen & Gebiete",
          rules: [
            { n: "8.1", t: "Anspruch", h: "<p>Jede Familie oder Gang darf höchstens <strong>eine Route</strong> beanspruchen. Der Anspruch muss mit einem nachweisbaren, legitimen RP-Grund begründet werden.</p>" },
            { n: "8.2", t: "Übernahme", h: "<p>Die Übernahme einer Route erfolgt über ein <strong>Best-of-Three</strong>. Nach der Übernahme gilt zwischen den beteiligten Fraktionen eine Waffenruhe von <strong>einer Woche</strong>.</p>" }
          ]
        },
        {
          id: "f9",
          num: "§ 9",
          title: "Konflikte, Forderungen & Gefechte",
          rules: [
            { n: "9.1", t: "Vorrang der Gesprächslösung", h: "<p>Konflikte sind vorrangig gewaltlos zu klären. Vor jeder bewaffneten Auseinandersetzung muss ein ernsthafter Gesprächsversuch stattgefunden haben.</p>" },
            { n: "9.2", t: "Waffenstillstand", h: "<p>Nach einem Gefecht gilt zwischen den beteiligten Fraktionen ein Waffenstillstand von <strong>3 Stunden</strong>. Ein Rückzug während eines aktiven Gefechts gilt als Niederlage.</p>" },
            { n: "9.3", t: "Neuaufnahmen", h: "<p>Während eines offenen Konflikts dürfen die beteiligten Fraktionen keine neuen Mitglieder aufnehmen.</p>" },
            { n: "9.4", t: "Forderungen", h: "<ul><li>Eine Forderung darf nur gestellt werden, wenn ein Großteil der gegnerischen Fraktion anwesend ist.</li><li>Sie muss verhältnismäßig sein.</li><li>Bis zum vereinbarten Termin darf nicht geschossen werden.</li><li>Ausgetragen wird im Best-of-Three – wer zuerst zwei Kämpfe gewinnt, gewinnt die Forderung.</li></ul>" },
            { n: "9.5", t: "Gefechtslimit", h: "<p>Verliert eine Fraktion drei Schussgefechte gegen dieselbe Fraktion, gilt zwischen beiden Fraktionen eine Pause von <strong>einer Woche</strong>.</p>" }
          ]
        },
        {
          id: "f10",
          num: "§ 10",
          title: "Base-Raids",
          rules: [
            { n: "10.1", t: "Voraussetzungen", h: "<p>Pro Tag ist höchstens <strong>eine</strong> Stürmung eines Fraktionsanwesens erlaubt. Sie setzt einen triftigen RP-Grund und einen vorherigen Gesprächsversuch voraus.</p>" }
          ]
        },
        {
          id: "f11",
          num: "§ 11",
          title: "Kriege",
          rules: [
            { n: "11.1", t: "Anmeldung", h: "<p>Kriege müssen vorab bei der Fraktionsverwaltung angemeldet werden. Nicht angemeldete Kriege führen zu einer Fraktionsverwarnung für alle beteiligten Fraktionen.</p>" },
            { n: "11.2", t: "Kriegsvertrag", h: "<p>Ein Kriegsvertrag regelt mindestens Kriegszeiten, Kriegszonen, die Erlaubnis von Drive-Bys sowie etwaige Ablösesummen.</p>" },
            { n: "11.3", t: "Neutralität", h: "<p>Nach Ende eines Krieges gilt zwischen den beteiligten Fraktionen eine Neutralität von <strong>7 Tagen</strong>.</p>" }
          ]
        },
        {
          id: "f12",
          num: "§ 12",
          title: "Bündnisse",
          rules: [
            { n: "12.1", t: "Anmeldung", h: "<p>Bündnisse müssen mit einem legitimen RP-Hintergrund bei der Fraktionsverwaltung angemeldet werden. Verbündete müssen bei gemeinsamen Aktionen einheitlich erkennbar sein.</p>" },
            { n: "12.2", t: "Gemeinsames Agieren", h: "<p>Ohne angemeldetes Bündnis ist das gemeinsame Agieren mit fremden Fraktionen verboten. Ausgenommen ist die Zusammenarbeit von Exekutive und Justiz.</p>" }
          ]
        },
        {
          id: "f13",
          num: "§ 13",
          title: "Blood-Out",
          rules: [
            { n: "13.1", t: "Durchführung", h: "<p>Ein Blood-Out kann ohne Zustimmung der betroffenen Person ausgesprochen werden; sie muss jedoch vorher darüber informiert werden. Mit dem anschließenden Respawn gilt der Blood-Out als vollzogen.</p>" },
            { n: "13.2", t: "Nach dem Blood-Out", h: "<p>Nach vollzogenem Blood-Out sind weitere RP-Stränge gegen die ehemalige Fraktion bzw. von dieser gegen die Person verboten.</p>" },
            { n: "13.3", t: "Flucht", h: "<p>Gelingt es der Person, sich <strong>2 Tage</strong> lang aktiv der Fraktion zu entziehen, ohne getötet zu werden, gilt sie als entkommen.</p>" }
          ]
        },
        {
          id: "f14",
          num: "§ 14",
          title: "Drive-By",
          rules: [
            { n: "14.1", t: "Regeln", h: "<ul><li>Der Fahrer darf während der Fahrt nicht schießen.</li><li>Beifahrer dürfen nur bei Schrittgeschwindigkeit (max. ca. <strong>15 km/h</strong>) schießen.</li><li>Unbeteiligte Opfer sind zu vermeiden.</li><li>Drive-Bys dienen ausschließlich RP-Zwecken und sind nur im Rahmen von Kriegen oder genehmigten Konflikten zulässig.</li></ul>" }
          ]
        },
        {
          id: "f15",
          num: "§ 15",
          title: "Dealer",
          rules: [
            { n: "15.1", t: "Einnehmen eines Dealers", h: "<p>Eine Fraktion darf einen Dealer höchstens <strong>2 Stunden</strong> am Stück besetzen.</p>" },
            { n: "15.2", t: "Räumung", h: "<p>Eine andere Fraktion kann die Räumung verlangen und muss dafür eine Frist von mindestens <strong>3 Minuten</strong> setzen. Wird der Dealer nicht fristgerecht geräumt, darf er gewaltsam übernommen werden.</p>" }
          ]
        }
      ]
    },

    /* ===================================================================== */
    {
      id: "streamer",
      title: "Streamer-Regelwerk",
      short: "Streamer",
      intro:
        "Dieses Regelwerk gilt für alle Content Creators, die Inhalte von LifeDistrict Roleplay streamen oder veröffentlichen. Streamer repräsentieren den Server nach außen und tragen daher besondere Verantwortung.",
      sections: [
        {
          id: "s1",
          num: "§ 1",
          title: "Genehmigung",
          rules: [
            { n: "1.1", t: "Streamer-Freigabe", h: "<p>Streams und Videos von LifeDistrict sind nur mit Freigabe durch das Team erlaubt. Die Freigabe wird per Ticket beantragt und kann jederzeit entzogen werden.</p>" },
            { n: "1.2", t: "Streamer-Rolle", h: "<p>Freigegebene Streamer erhalten im Discord die Streamer-Rolle und dürfen ihre Streams im dafür vorgesehenen Kanal ankündigen.</p>" }
          ]
        },
        {
          id: "s2",
          num: "§ 2",
          title: "Respekt & Professionalität",
          rules: [
            { n: "2.1", t: "Auftreten", h: "<p>Streamer verhalten sich gegenüber Zuschauern, anderen Creators, Spielern und dem Team jederzeit respektvoll und professionell. Beleidigungen, Diskriminierung und Hassrede sind verboten.</p>" },
            { n: "2.2", t: "Vorbildfunktion", h: "<p>Die Regeln von LifeDistrict gelten für Streamer online wie offline. Streamer sind Vorbild für ihre Community.</p>" }
          ]
        },
        {
          id: "s3",
          num: "§ 3",
          title: "Inhalte",
          rules: [
            { n: "3.1", t: "Zulässige Inhalte", h: "<p>Inhalte müssen den Regeln von LifeDistrict sowie den Richtlinien der jeweiligen Plattform entsprechen. Illegale, unangemessene oder jugendgefährdende Inhalte sind verboten.</p>" },
            { n: "3.2", t: "Urheberrecht", h: "<p>Urheberrechte Dritter (z. B. Musik) sind zu beachten. Für Rechteverletzungen ist allein der Streamer verantwortlich.</p>" },
            { n: "3.3", t: "Keine Supportinhalte", h: "<p>Supportgespräche, Tickets und interne Teamkommunikation dürfen nicht gezeigt werden.</p>" }
          ]
        },
        {
          id: "s4",
          num: "§ 4",
          title: "Community & Chat",
          rules: [
            { n: "4.1", t: "Chat-Moderation", h: "<p>Streamer sind für die Inhalte in ihrem Chat verantwortlich und müssen diesen angemessen moderieren.</p>" },
            { n: "4.2", t: "Keine Hetze", h: "<p>Spieler, Fraktionen oder Teammitglieder dürfen im Stream nicht schlechtgeredet werden. Server-schädigende Äußerungen sind zu unterlassen; Kritik gehört in ein Ticket.</p>" },
            { n: "4.3", t: "Stream-Sniping", h: "<p>Zuschauer dürfen den Streamer nicht über Informationen aus anderen Streams versorgen und umgekehrt (Metagaming). Streamer weisen ihren Chat aktiv darauf hin.</p>" },
            { n: "4.4", t: "Positives Klima", h: "<p>Streamer fördern eine positive Atmosphäre und tragen zu einem guten Bild von LifeDistrict bei.</p>" }
          ]
        },
        {
          id: "s5",
          num: "§ 5",
          title: "Werbung & Sponsoring",
          rules: [
            { n: "5.1", t: "Kennzeichnung", h: "<p>Werbung und gesponserte Inhalte müssen gemäß den gesetzlichen Vorgaben klar gekennzeichnet werden.</p>" },
            { n: "5.2", t: "Fremdwerbung", h: "<p>Werbung für andere Roleplay-Server sowie für Produkte oder Dienste, die gegen diese Regeln verstoßen, ist während eines LifeDistrict-Streams verboten.</p>" }
          ]
        },
        {
          id: "s6",
          num: "§ 6",
          title: "Technik",
          rules: [
            { n: "6.1", t: "Qualität", h: "<p>Streams sollen technisch einwandfrei sein – mit guter Bild- und Tonqualität, stabiler Verbindung und ohne ständige Unterbrechungen.</p>" },
            { n: "6.2", t: "Mitspieler", h: "<p>Der Stream darf das Spielerlebnis anderer nicht beeinträchtigen (z. B. durch übermäßige Lautstärke oder Alerts im Voice-Chat).</p>" }
          ]
        },
        {
          id: "s7",
          num: "§ 7",
          title: "Datenschutz",
          rules: [
            { n: "7.1", t: "Persönliche Daten", h: "<p>Die Privatsphäre anderer ist zu respektieren. Persönliche Daten (z. B. echte Namen, Discord-IDs, IP-Adressen) dürfen nicht ohne Zustimmung veröffentlicht werden.</p>" },
            { n: "7.2", t: "Eigene Daten", h: "<p>Streamer schützen eigene und fremde Daten vor unbefugtem Zugriff und blenden sensible Informationen (z. B. Discord-Fenster, Desktop) aus.</p>" }
          ]
        },
        {
          id: "s8",
          num: "§ 8",
          title: "LifeDistrict-spezifische Regeln",
          rules: [
            { n: "8.1", t: "Streamtitel", h: "<p>„LifeDistrict“ muss während des gesamten Streams im Streamtitel erkennbar sein.</p>" },
            { n: "8.2", t: "Ankündigungen", h: "<p>Stream-Ankündigungen im LifeDistrict-Discord dürfen nur veröffentlicht werden, wenn tatsächlich auf LifeDistrict gestreamt wird.</p>" },
            { n: "8.3", t: "Verstöße", h: "<p>Bei Verstößen kann die Streamer-Freigabe vorübergehend oder dauerhaft entzogen werden. Weitere Sanktionen nach dem Allgemeinen Regelwerk bleiben unberührt.</p>" }
          ]
        }
      ]
    }
  ]
};

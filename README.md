# zdroba.at
### Meine persönliche Website

Herzlich willkommen zur Codebasis meiner persönlichen Website! Dieses auf <kbd>Github.com</kbd> gestellte Material zeigt den aktuellen Stand des Codes sowie alle commits und Änderungen, die sich bisher getan haben. Anschließend wurde von mir fleißig protokolliert.

Was sich neues im Code getan hat: <br>

### 28.12.2026

<ul>
    <li><kbd>./<b>index.html</b></kbd>:
        <ul>
            <li>Es wurde im <kbd>head</kbd> ein <kbd>style</kbd>-Element addiert, damit diese styles explizit auf das <kbd>index.html</kbd> gelten.</li>
            <li>Es wurde ein <kbd>div#kntkt</kbd> erstellt und fertiggestellt.</li>
            <li>Im <kbd>footer</kbd> wurden die <kbd>a</kbd>-Elemente richtig gelinkt, formatiert und beschriftet.</li>
        </ul>
    </li>
    <li><kbd>./<b>index.css</b></kbd>: Die Klasse <kbd>.spacedivs</kbd> kriegt den <kbd>margin: 0 !important;</kbd>. <kbd>!important</kbd> besagt, dass das Element stylistisch bei der Eigenschaft <b>gar nicht</b> manipuliert werden kann.</li>
    <li><kbd>./html/<b>depression.html</b></kbd>: Webpage erstellt und fertiggeschrieben.</li>
    <li><kbd>./<b>node-modules</b></kbd>: Durch <kbd>npm init</kbd> installiert. Es wurde auch danach <kbd>npm i bootstrap-icons</kbd> durchgeführt.</li>
</ul>

### 27.12.2026

<ul>
    <li><kbd>./<b>index.html</b></kbd>:
        <ul>
            <li><kbd>#thebg</kbd> neu umgestaltet.</li>
            <li>Die <kbd>a</kbd>-Elemente vom <kbd>#mknp</kbd> bekamen bei einer Klassenzuweisung einen Schreibfehler, welcher jetzt erkannt und behoben wurde. Das Element funktioniert jetzt genau, wie es sollte.</li>
            <li>Das <kbd>footer</kbd>-Element wurde erstellt, geschrieben und formatiert.</li>
        </ul>
    </li>
    <li><kbd>./<b>index.css</b></kbd>:
        <ul>
            <li>Das <kbd>::selection</kbd>-Pseudoelement wurde erstellt und mit Bedingungen gefüllt. Dieses Pseudoelement bestimmt <i>Styles</i> für mit der linken Maustaste ausgewählte Elemente.</li>
            <li>Die <kbd>a</kbd>-Elemente im <kbd>footer</kbd> haben die <kbd>text-decoration: none;</kbd>-Bedingung bekommen; d.h. dass die Links im <kbd>footer</kbd>-Bereich <b>keine</b> Unterlinien haben. Standarmäßig haben sie sie schon.</li>
        </ul>
    </li>
    <li><kbd>./js/<b>index.js</b></kbd>: Im <kbd>./index.html</kbd> gibt es ein <kbd>span#thisyear</kbd>, welches das jetzige Jahr anzeigen soll. <br>
    Die <kbd>footerGetYear()</kbd> rekursive <kbd>function</kbd> erfüllt dies.
    </li>
    <li><kbd>./<b>README.md</b></kbd>: Auf dem Stand vom 27.12.2026 gebracht und dementsprechend weitermodifiziert.</li>
</ul>

### 25.12.2026

<ul>
    <li><kbd>./<b>index.html</b></kbd>:
        <ul>
            <li>Das <kbd>h1</kbd> beim <kbd>#introh</kbd> bekommt anhand einer <kbd>@media</kbd>-Query (siehe <kbd>./index.css</kbd>) verschiedene Textgrößen je nach Bildschrirmbreite.</li>
            <li>Den <kbd>.card</kbd>-Elementen wird anstatt ein <kbd>sm:my-3</kbd> durch ein einfaches <kbd>my-3</kbd> zugewiesen. Es gab nämlich Probleme dabei, bei kleineren Displays ein vertikaler Abstand zwischen den <kbd>.card</kbd>-Elementen zuzuweisen, daher die Vereinfachung ins allgemeinere Abstand.</li>
            <li>Das <kbd>#thebg</kbd>-<kbd>div</kbd> wird erstellt, der <kbd>.spacedivs</kbd>-Klasse zugewiesen und im Nachhinein Inhalt eingegeben und formatiert. Diese Sektion ist <b>derweil noch <span style="color: red;">NICHT</span> fertig</b>. (Stand: 25.12.2026)</li>
        </ul>
    </li>
    <li><kbd>./<b>index.css</b></kbd>:
        <ul>
            <li>Es wurden zwei <kbd>@media</kbd>-Queries erstellt. Eines soll den kleineren und das andere den größeren Displays formatieren.</li>
            <li>Beim <kbd>body</kbd> wurde die <kbd>hyphens: auto;</kbd>-Bedingung eingefügt, welche für Linienumbrüche bei Silbentrennung sorgt. Normalerweise kommt es zu keinen Umbrüchen in HTML-Dokumenten.</li>
        </ul>
    </li>
    <li>
        <kbd>./<b>README.md</b></kbd>: Auf dem Stand vom 25.12.2026 gebracht und dementsprechend weitermodifiziert.
    </li>
</ul>

### 24.12.2026

<ul>
    <li><kbd>./<b>index.html</b></kbd>: 
        <ul>
            <li><kbd>#whoami</kbd> bekommt eine (BS6) Hintergrundfarbe und eine <kbd>.card > .row > .card*3</kbd>-Struktur. Die <kbd>.card</kbd>-Elemente wurden auch formatiert.</li>
            <li><kbd>#mknp</kbd> bekommt ein Styling (Hintergrundfarbe und die <kbd>.card</kbd>-Elemente wurden formatiert).</li>
        </ul>
    </li>
    <li><kbd>./<b>index.css</b></kbd>:
        <ul>
            <li><kbd>.card-footer { height: 100%; }</kbd>, damit sich der Hintergrund über der ganzen <kbd>.card</kbd> ausstreckt und keine "weiße Lücken" (Whitespaces) hinterlässt.</li>
            <li>Den <kbd>.card</kbd>-Elementen wurde jeder Rahmen gelöscht, damit deren Design als flüssiger ankommt.</li>
        </ul>
    </li>
    <li><kbd>./<b>README.md</b></kbd>: Auf dem Stand vom 24.12.2026 gebracht und dementsprechend weitermodifiziert.</li>
</ul>

### 23.12.2026
<ul>
    <li><kbd>./<b>index.html</b></kbd>:
        <ul>
            <li><kbd>.spacedivs</kbd> erhält die Sektion <i>Meine Kernpunkte</i>.</li>
            <li><kbd>#whoami</kbd> hinzugefügt und provisorisch teilweise mit einer Liste abgeschlossen.</li>
        </ul>
    </li>
    <li><kbd>./css/<b>index.css</b></kbd>: Im <kbd>#introh</kbd> wurde <kbd>height: <b>100vw</b>;</kbd> durch <kbd>height: <b><u>50</u>vw</b>;</kbd> ersetzt.</li>
    <li><kbd>./js/<b>index.js</b></kbd>: Der Code zur ursprünglichen automatischen Dynamik des Haupttitels wurde entfernt und durch einen <kbd>console.log(!![]);</kbd> ersetzt.</li>
    <li><kbd>./<b>README.md</b></kbd>:
        <ul>
            <li>README erstellt und auf dem Stand vom 23 Dez. 2026 gebracht.</li>
            <li>Weitermodifiziert.</li>
        </ul>
    </li>
</ul>
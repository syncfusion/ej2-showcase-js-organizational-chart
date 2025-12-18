import { expandIcon  } from './index.js';
class UtilityMethods {
    constructor() {
        this.matchingNodes = [];
        this.currentShapeTemplate = 'Image at left';
        this.currentIndex = 0;
        this.showHidePictures=[]
    }

    // To execute toolbar click operation.
    toolbarClick(args) {
        const item = args.item.tooltipText;
        switch (item) {
            case 'Save Diagram':
                this.download(diagram.ej2_instances[0].saveDiagram());
                break;
            case 'Open Diagram':
                document.querySelector('.e-file-select-wrap button').click();
                break;
            case 'Print Diagram':
                this.btnPrintClick();
                break;
            case 'Export Diagram':
                exportDialog.ej2_instances[0].show();
                break;
             case 'Undo':
                diagram.ej2_instances[0].undo();
                break;
            case 'Redo':
                diagram.ej2_instances[0].redo();
                break;
            case 'Bold':
                this.applyStyle('bold');
                break;
            case 'Italic':
                this.applyStyle('italic');
                break;
            case 'Underline':
                this.applyStyle('underline');
                break;
            case 'Select Tool':
                diagram.ej2_instances[0].clearSelection();
                diagram.ej2_instances[0].tool = ej.diagrams.DiagramTools.Default;
                break;
            case 'Pan Tool':
                diagram.ej2_instances[0].clearSelection();
                diagram.ej2_instances[0].tool = ej.diagrams.DiagramTools.ZoomPan;
                break;
            case 'Overview':
                this.toggleOverview(args);
                break;
        }
        if (item === 'Select Tool' || item === 'Pan Tool') {
            if (!args.item.cssClass.includes('tb-item-selected')) {
                this.removeSelectedToolbarItem();
                args.item.cssClass += ' tb-item-selected';
            }
        }
        diagram.ej2_instances[0].dataBind();
    }
    // To apply annotation style to the selected Node.
    applyStyle(style) {
        const node = diagram.ej2_instances[0].selectedItems.nodes[0];
        switch (style) {
            case 'bold':
                node.data.IsBold = !node.data.IsBold;
                break;
            case 'italic':
                node.data.IsItalic = !node.data.IsItalic;
                break;
            case 'underline':
                node.data.Decoration = node.data.Decoration === 'Underline' ? 'None' : 'Underline';
                break;
        }
        const args = { itemData: { text: style } };
        this.fontStyleChange(args);
    }

    fontColorChange(args) {
        var parameter = { itemData:{text:args.value},itemValue:'fontColor'};
        this.fontStyleChange(parameter);
    };
    // To change font style of the selected node.
    fontStyleChange(args) {
        var type;
        var font = args.itemData.text;
        var node = diagram.ej2_instances[0].selectedItems.nodes[0];
        if(args.value){
            type = 'fontSize';
            node.data.FontSize = font;
        }else if(args.itemData.text === 'bold'){
            type = 'bold';
        }else if(args.itemData.text === 'italic'){
            type = 'italic';
        }
        else if(args.itemData.text === 'underline'){
            type = 'underline';
        }
        else if(args.itemValue === 'fontColor'){
            type = 'fontColor';
            node.data.color = font;
        }
        else{
            type = 'fontFamily';
            node.data.FontFamily = font;
        }
        var name = document.getElementById(node.id + '_text1_text');
        if (name) {
          if (type === 'fontSize') {
            name.style.fontSize = font;
          } else if (type === 'bold') {
            name.style.fontWeight = node.data.IsBold ? 'bold' : 'normal';
          } else if (type === 'italic') {
            name.style.fontStyle = node.data.IsItalic ? 'italic' : 'normal';
          } else if (type === 'underline') {
            name.style.textDecoration = node.data.Decoration;
          } else if (type === 'fontColor') {
            name.style.fill = font;
          } else {
            name.style.fontFamily = font;
          }
        }

        var desig = document.getElementById(node.id+ '_desig_text');
        if(desig){
            if(type === 'fontSize'){
                desig.style.fontSize = font;
            }else if(type === 'bold'){
                desig.style.fontWeight = node.data.IsBold ? 'bold' : 'normal';
            }
            else if(type === 'italic'){
                desig.style.fontStyle = node.data.IsItalic ? 'italic' : 'normal';
            }
            else if(type === 'underline'){
                desig.style.textDecoration = node.data.Decoration;
            }
            else if(type === 'fontColor'){
                desig.style.fill = font;
            }
            else{
                desig.style.fontFamily = font;
            }
        }
        var team = document.getElementById(node.id+ '_team_text');
        if(team){
            if(type === 'fontSize'){
                team.style.fontSize = font;
            }
            else if(type === 'bold'){
                team.style.fontWeight = node.data.IsBold ? 'bold' : 'normal';
            }
            else if(type === 'italic'){
                team.style.fontStyle = node.data.IsItalic ? 'italic' : 'normal';
            }
            else if(type === 'underline'){
                team.style.textDecoration = node.data.Decoration;
            }
            else if(type === 'fontColor'){
                team.style.fill = font;
            }
            else{
                team.style.fontFamily = font;
            }
        }
        var email = document.getElementById(node.id+ '_email_text');
        if(email){
            if(type === 'fontSize'){
                email.style.fontSize = font;
            }
            else if(type === 'bold'){
                email.style.fontWeight = node.data.IsBold ? 'bold' : 'normal';
            }
            else if(type === 'italic'){
                email.style.fontStyle = node.data.IsItalic ? 'italic' : 'normal';
            }
            else if(type === 'underline'){
                email.style.textDecoration = node.data.Decoration;
            }
            else if(type === 'fontColor'){
                email.style.fill = font;
            }
            else{
                email.style.fontFamily = font;
            }
        }
        var phone = document.getElementById(node.id+ '_phone_text');
        if(phone){
            if(type === 'fontSize'){
                phone.style.fontSize = font;
            }
            else if(type === 'bold'){
                phone.style.fontWeight = node.data.IsBold ? 'bold' : 'normal';
            }
            else if(type === 'italic'){
                phone.style.fontStyle = node.data.IsItalic ? 'italic' : 'normal';
            }
            else if(type === 'underline'){
                phone.style.textDecoration = node.data.Decoration;
            }
            else if(type === 'fontColor'){
                phone.style.fill = font;
            }
            else{
                phone.style.fontFamily = font;
            }
        }
        var employeeID = document.getElementById(node.id+ '_eid_text');
        if(employeeID){
            if(type === 'fontSize'){
                employeeID.style.fontSize = font;
            }
            else if(type === 'bold'){
                employeeID.style.fontWeight = node.data.IsBold ? 'bold' : 'normal';
            }
            else if(type === 'italic'){
                employeeID.style.fontStyle = node.data.IsItalic ? 'italic' : 'normal';
            }
            else if(type === 'underline'){
                employeeID.style.textDecoration = node.data.Decoration;
            }
            else if(type === 'fontColor'){
                employeeID.style.fill = font;
            }
            else{
                employeeID.style.fontFamily = font;
            }
        }
    }
    // To change fill color of the selected node.
    fillColorChange(args) {
        const fillColor = args.value;
        diagram.ej2_instances[0].selectedItems.nodes.forEach(node => {
            const outerContainer = document.getElementById(`${node.id}_outerstack`);
            outerContainer.style.fill = fillColor;
            node.addInfo.fill = fillColor;
            node.data.Fill = fillColor;
            node.style.fill = fillColor;
        });
        diagram.ej2_instances[0].dataBind();
    }

    // To change stroke color of the selected node.
    strokeColorChange(args) {
        const strokeColor = args.value;
        diagram.ej2_instances[0].selectedItems.nodes.forEach(node => {
            const outerContainer = document.getElementById(`${node.id}_outerstack`);
            outerContainer.style.stroke = strokeColor;
            node.data.StrokeColor = strokeColor;
            node.style.strokeColor = strokeColor;
        });
        diagram.ej2_instances[0].dataBind();
    }

    // To toggle overview visibility.
    toggleOverview(args) {
        const overviewContainer = document.getElementById('overview-container');
        const position = overviewContainer.style.position;
        if (position === 'absolute') {
            overviewContainer.style.position = '';
            overviewContainer.style.zIndex = '-1';
            args.item.cssClass = args.item.cssClass.replace('active', '');
        } else {
            overviewContainer.style.position = 'absolute';
            overviewContainer.style.zIndex = '1000';
            args.item.cssClass += ' active';
            document.getElementById('overview').ej2_instances[0].refresh();
        }
    }

    // To download diagram JSON.
    download(data) {
        const dataStr = `data:text/json;charset=utf-8,${encodeURIComponent(data)}`;
        const a = document.createElement('a');
        a.href = dataStr;
        a.download =  document.getElementById('diagramName') ? document.getElementById('diagramName').innerHTML+'.json':'Diagram.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
    }

    // To remove toolbar selected item.
    removeSelectedToolbarItem() {
        toolbarEditor.ej2_instances[0].items.forEach(item => {
            if (item.cssClass.includes('tb-item-selected') && item.tooltipText !== 'Overview') {
                item.cssClass = item.cssClass.replace(' tb-item-selected', '');
            }
        });
        toolbarEditor.ej2_instances[0].dataBind();
    }

    // To print the diagram
    btnPrintClick() {
        const options = { region: 'Content' };
        const { horizontalOffset: hOffset, verticalOffset: vOffset, currentZoom: zoom } = diagram.ej2_instances[0].scrollSettings;
        localStorage.setItem('print', diagram.ej2_instances[0].saveDiagram());
        diagram.ej2_instances[0].loadDiagram(localStorage.getItem('print'));
        diagram.ej2_instances[0].print(options);

        if (zoom <= 0.45) {
            diagram.ej2_instances[0].fitToPage({ mode: 'Page', region: 'Content' });
        } else {
            diagram.ej2_instances[0].scrollSettings.horizontalOffset = hOffset;
            diagram.ej2_instances[0].scrollSettings.verticalOffset = vOffset;
        }
        diagram.ej2_instances[0].dataBind();
    }

    // To export the diagram.ej2_instances[0].
    btnExportClick() {
        const { horizontalOffset: hOffset, verticalOffset: vOffset, currentZoom: zoom } = diagram.ej2_instances[0].scrollSettings;
        localStorage.setItem('export', diagram.ej2_instances[0].saveDiagram());
        diagram.ej2_instances[0].loadDiagram(localStorage.getItem('export'));
        diagram.ej2_instances[0].exportDiagram({
            fileName: document.getElementById("exportfileName").value,
            format: document.getElementById("exportFormat").value,
            mode: 'Download'
        });

        if (zoom <= 0.45) {
            diagram.ej2_instances[0].fitToPage({ mode: 'Page', region: 'Content' });
        } else {
            diagram.ej2_instances[0].scrollSettings.horizontalOffset = hOffset;
            diagram.ej2_instances[0].scrollSettings.verticalOffset = vOffset;
        }
        diagram.ej2_instances[0].dataBind();
        exportDialog.ej2_instances[0].hide();
    }

    updateSelection(menuitem) {
        for (var i = 0; i < menuitem.parentObj.items.length; i++) {
            // To check the sub items of paper size menu item.
            if (menuitem.text === menuitem.parentObj.items[i].text) {
                menuitem.parentObj.items[i].iconCss = 'sf-icon-check-tick';
            }
            else {
                menuitem.parentObj.items[i].iconCss = '';
            }
        }
    };


    // To update paper size.
    paperListChange(args) {
        const value = args.value || args.item.value;
        const paperSize = this.getPaperSize(value);
        var pageWidth = paperSize.pageWidth;
         var pageHeight = paperSize.pageHeight;

        if (pageWidth && pageHeight) {
            if (diagram.ej2_instances[0].pageSettings.orientation === 'Portrait') {
                if (pageWidth > pageHeight) {
                    [pageWidth, pageHeight] = [pageHeight, pageWidth];
                }
            } else {
                if (pageHeight > pageWidth) {
                    [pageHeight, pageWidth] = [pageWidth, pageHeight];
                }
            }
            diagram.ej2_instances[0].pageSettings.width = pageWidth;
            diagram.ej2_instances[0].pageSettings.height = pageHeight;
        } else {
            diagram.ej2_instances[0].pageSettings.width = 1460;
            diagram.ej2_instances[0].pageSettings.height = 600;
        }
        diagram.ej2_instances[0].dataBind();
    }

    // To get paper size.
    getPaperSize(args) {
        var paperSize = new PaperSize();
        switch (args) {
            case 'Letter':
                paperSize.pageWidth = 816;
                paperSize.pageHeight = 1056;
                break;
            case 'Legal':
                paperSize.pageWidth = 816;
                paperSize.pageHeight = 1344;
                break;
            case 'Tabloid':
                paperSize.pageWidth = 1056;
                paperSize.pageHeight = 1632;
                break;
            case 'A0':
                paperSize.pageWidth = 3179;
                paperSize.pageHeight = 4494;
                break;
             case 'A1':
                paperSize.pageWidth = 2245;
                paperSize.pageHeight = 3179;
                break;
             case 'A2':
                paperSize.pageWidth = 1587;
                paperSize.pageHeight = 2245;
                break;
            case 'A3':
                paperSize.pageWidth = 1122;
                paperSize.pageHeight = 1587;
                break;
            case 'A4':
                paperSize.pageWidth = 793;
                paperSize.pageHeight = 1122;
                break;
            case 'A5':
                paperSize.pageWidth = 559;
                paperSize.pageHeight = 793;
                break;
            case 'A6':
                paperSize.pageWidth = 396;
                paperSize.pageHeight = 559;
                break;
        }
        return paperSize;
    }

    // To get dialog buttons.
    getDialogButtons(dialogType) {
        const buttons = [];
        switch (dialogType) {
            case 'export':
                buttons.push({
                    click: this.btnExportClick.bind(this),
                    buttonModel: { content: 'Export', cssClass: 'e-flat e-db-primary', isPrimary: true }
                });
                break;
            case 'editNode':
                buttons.push({
                    click: this.btnEditNodeClick.bind(this),
                    buttonModel: { content: 'Apply', cssClass: 'e-flat e-db-primary', isPrimary: true }
                });
                break;
            case 'search':
                buttons.push(
                    {
                        click: this.btnSearchClick.bind(this),
                        buttonModel: { cssClass: 'e-flat e-db-primary', iconCss: 'e-icons e-search', isPrimary: true }
                    },
                    {
                        click: this.btnPrevClick.bind(this),
                        buttonModel: { content: '&#171; Previous', cssClass: 'e-flat e-db-primary', isPrimary: true }
                    },
                    {
                        click: this.btnNextClick.bind(this),
                        buttonModel: { content: 'Next &#187;', cssClass: 'e-flat e-db-primary', isPrimary: true }
                    }
                );
                break;
        }

        if (dialogType !== 'search') {
            buttons.push({
                click: this.btnCancelClick.bind(this),
                buttonModel: { content: 'Cancel', cssClass: 'e-flat', isPrimary: true }
            });
        }
        return buttons;
    }

    // To handle search functionality.
    btnSearchClick(args) {
        const selectedValue = document.getElementById('searchDropDown').value;
        const searchText = document.getElementById('searchBox').value.trim().toLowerCase();
        this.matchingNodes = [];
        this.currentIndex = 0;
        diagram.ej2_instances[0].clearSelection();

        if (!searchText) return; // Skip if empty

        this.matchingNodes = diagram.ej2_instances[0].nodes.filter(node => {
            const data = node.data;
            const fieldValue = (field) =>
                data[field] ? data[field].toString().toLowerCase().replace(/\s+/g, '') : '';

            switch (selectedValue) {
                case 'Name':
                    return fieldValue('Name').includes(searchText);
                case 'Employee ID':
                    return fieldValue('EmployeeID').includes(searchText);
                case 'Designation':
                    return fieldValue('Designation').includes(searchText);
                case 'Team':
                    return fieldValue('Team').includes(searchText);
                case 'Email ID':
                    return fieldValue('EmailId').includes(searchText);
                case 'Phone Number':
                    return fieldValue('PhoneNumber').includes(searchText);
                default:
                    return false;
            }
        });

        if (this.matchingNodes.length > 0) {
            diagram.ej2_instances[0].select([this.matchingNodes[this.currentIndex]]);
        }
    }


    btnNextClick() {
        if (this.matchingNodes.length > 0) {
            this.currentIndex = (this.currentIndex + 1) % this.matchingNodes.length;
            diagram.ej2_instances[0].select([this.matchingNodes[this.currentIndex]]);
        }
    }

    btnPrevClick() {
        if (this.matchingNodes.length > 0) {
            this.currentIndex = (this.currentIndex - 1 + this.matchingNodes.length) % this.matchingNodes.length;
            diagram.ej2_instances[0].select([this.matchingNodes[this.currentIndex]]);
        }
    }

    btnCancelClick(args) {
        const key = args.target.offsetParent.id;
        if (key === 'exportDialog') {
            exportDialog.ej2_instances[0].hide();
        } else if (key === 'editNodeDialog') {
            editNodeDialog.ej2_instances[0].hide();
        }
    }

    // To edit the employee details in a node.
    btnEditNodeClick() {
        const node = diagram.ej2_instances[0].selectedItems.nodes[0];
        let name = document.getElementById('nodeName');
        let designation = document.getElementById('nodeRole');
        let employeeID = document.getElementById('nodeEmployeeID');
        let team = document.getElementById('nodeTeam');
        let email = document.getElementById('nodeEmail');
        let phoneNo = document.getElementById('nodePhoneNumber');
        node.data.Name = name.value;
        var nameText = document.getElementById(node.id + '_text1_text');
        if (nameText) {
            let nameTspanElement = nameText.querySelector("tspan");
            if (nameTspanElement) nameTspanElement.textContent = name.value;
        }
        node.data.Designation = designation.value;
        var desigText = document.getElementById(node.id + '_desig_text');
        if (desigText) {
            let designTspanElement = desigText.querySelector("tspan");
            if (designTspanElement) designTspanElement.textContent = designation.value;
        }
        node.data.EmployeeID = employeeID.value;
        var eidText = document.getElementById(node.id + '_eid_text');
        if (eidText) {
            let eidTspanElement = eidText.querySelector("tspan");
            if (eidTspanElement) eidTspanElement.textContent = employeeID.value;
        }
        node.data.Team = team.value;
        var teamText = document.getElementById(node.id + '_team_text');
        if (teamText) {
            let teamTspanElement = teamText.querySelector("tspan");
            if (teamTspanElement) teamTspanElement.textContent = team.value;
        }
        node.data.EmailId = email.value;
        var emailText = document.getElementById(node.id + '_email_text');
        if (emailText) {
            let emailTspanElement = emailText.querySelector("tspan");
            if (emailTspanElement) emailTspanElement.textContent = email.value;
        }
        node.data.PhoneNumber = phoneNo.value;
        var phoneText = document.getElementById(node.id + '_phone_text');
        if (phoneText) {
            let phoneTspanElement = phoneText.querySelector("tspan");
            if (phoneTspanElement) phoneTspanElement.textContent = phoneNo.value;
        }
        node.tooltip.content = this.getContent(node.data);
        diagram.setNodeTemplate = diagram.setNodeTemplate;
        editNodeDialog.ej2_instances[0].hide();
    }

    zoomChange(args, diagram) {
        if (args.isInteracted) {
            const zoom = { zoomFactor: ((args.value / 100) / diagram.scrollSettings.currentZoom) - 1 };
            diagram.zoomTo(zoom);
            document.getElementById('zoomSliderText').value = `${args.value}%`;
            diagram.dataBind();
        }
    }
    getContent(obj) {
        var tooltipContent = document.createElement('div');
        tooltipContent.innerHTML = `
          <div>
            <table style="border-collapse: collapse; width: 200px; background-color: #f4f4f4;">
            <tr>
                <td style="border: 1px solid #d3d3d3; padding: 5px; background-color: #e9e9e9;">Name:</td>
                <td style="border: 1px solid #d3d3d3; padding: 5px;">${obj.Name}</td>
            </tr>
              <tr>
                <td style="border: 1px solid #d3d3d3; padding: 5px; background-color: #e9e9e9;">Role:</td>
                <td style="border: 1px solid #d3d3d3; padding: 5px;">${obj.Designation}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #d3d3d3; padding: 5px; background-color: #e9e9e9;">Empoyee ID:</td>
                <td style="border: 1px solid #d3d3d3; padding: 5px;">${obj.EmployeeID}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #d3d3d3; padding: 5px; background-color: #e9e9e9;">Team:</td>
                <td style="border: 1px solid #d3d3d3; padding: 5px;">${obj.Team}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #d3d3d3; padding: 5px; background-color: #e9e9e9;">Email ID::</td>
                <td style="border: 1px solid #d3d3d3; padding: 5px;">${obj.EmailId}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #d3d3d3; padding: 5px; background-color: #e9e9e9;">Phone Number:</td>
                <td style="border: 1px solid #d3d3d3; padding: 5px;">${obj.PhoneNumber}</td>
              </tr>
            </table>
          </div>`;
        return tooltipContent;
    }
    updateNodeTemplate(newValue, template, fieldsList) {
        diagram.ej2_instances[0].setNodeTemplate = function(obj,diagram) {
            let content = new ej.diagrams.StackPanel();
            content.id = obj.id + '_outerstack';
            content.orientation = 'Horizontal';
            content.style.fill = obj.data.Fill;
            content.style.strokeColor = obj.data.StrokeColor;
            content.padding = { left: 5, right: 10, top: 5, bottom: 5 };

            // Add the line at the top of the outer stack
            let line = new ej.diagrams.PathElement();
            line.data = 'M0,0 L1,0'; // Line from (0,0) to (1,0)
            line.width = 2;
            line.height = 1;
            line.style.strokeWidth = 2;
            line.style.margin = { left: 20, right: 20, top: 20, bottom: 20 };
            line.style.strokeColor = (obj.data).RatingColor;
            line.horizontalAlignment = 'Stretch';
            line.verticalAlignment = 'Top';
            line.id = obj.id + '_line';

            let image = new ej.diagrams.ImageElement();
            image.width = 50;
            image.height = 50;
            image.source = (obj.data).ImageUrl ? (obj.data).ImageUrl : '';
            image.id = obj.id + '_pic';
            image.style.strokeColor = 'transparent';
            image.style.fill = 'transparent';

            let innerStack = new ej.diagrams.StackPanel();
            innerStack.style.strokeColor = 'transparent';
            innerStack.style.fill = 'transparent';
            innerStack.margin = { left: 5, right: 0, top: 0, bottom: 0 };
            innerStack.id = obj.id + '_innerstack';
            let text;let desigText;let teamText;let eidText;let emailText;let phoneText;
            let childElements = [];
           if(newValue.indexOf('Name') !== -1){
                text = new ej.diagrams.TextElement();
                text.content = (obj.data).Name;
                text.style.color = obj.data.color;
                text.style.bold = obj.data.IsBold;
                text.style.italic = obj.data.IsItalic;
                text.style.textDecoration = obj.data.Decoration;
                text.style.fontSize = obj.data.FontSize;
                text.style.fontFamily = obj.data.FontFamily;
                text.style.strokeColor = 'none';
                text.horizontalAlignment = 'Left';
                text.style.fill = 'none';
                text.id = obj.id + '_text1';
                childElements.push(text);
           }
           if(newValue.indexOf('Desig') !== -1){
                desigText = new ej.diagrams.TextElement();
                desigText.margin = { left: 0, right: 0, top: 5, bottom: 0 };
                desigText.content = (obj.data).Designation;
                desigText.style.color = obj.data.color;
                desigText.style.strokeColor = 'none';
                desigText.style.fontSize = obj.data.FontSize;
                desigText.style.fontFamily = obj.data.FontFamily;
                desigText.style.bold = obj.data.IsBold;
                desigText.style.italic = obj.data.IsItalic;
                desigText.style.textDecoration = obj.data.Decoration;
                desigText.style.fill = 'none';
                desigText.horizontalAlignment = 'Left';
                desigText.style.textWrapping = 'Wrap';
                desigText.id = obj.id + '_desig';
                childElements.push(desigText);
           }
           if(newValue.indexOf('Team') !== -1){
                teamText = new ej.diagrams.TextElement();
                teamText.margin = { left: 0, right: 0, top: 5, bottom: 0 };
                teamText.content = (obj.data).Team;
                teamText.style.color = obj.data.color;
                teamText.style.strokeColor = 'none';
                teamText.style.fontSize = obj.data.FontSize;
                teamText.style.fontFamily = obj.data.FontFamily;
                teamText.style.bold = obj.data.IsBold;
                teamText.style.italic = obj.data.IsItalic;
                teamText.style.textDecoration = obj.data.Decoration;
                teamText.style.fill = 'none';
                teamText.horizontalAlignment = 'Left';
                teamText.style.textWrapping = 'Wrap';
                teamText.id = obj.id + '_team';
                childElements.push(teamText);
           }
           if(newValue.indexOf('EID') !== -1){
                eidText = new ej.diagrams.TextElement();
                eidText.margin = { left: 0, right: 0, top: 5, bottom: 0 };
                eidText.content = (obj.data).EmployeeID;
                eidText.style.color = obj.data.color;
                eidText.style.strokeColor = 'none';
                eidText.style.fontSize = obj.data.FontSize;
                eidText.style.fontFamily = obj.data.FontFamily;
                eidText.style.bold = obj.data.IsBold;
                eidText.style.italic = obj.data.IsItalic;
                eidText.style.textDecoration = obj.data.Decoration;
                eidText.style.fill = 'none';
                eidText.horizontalAlignment = 'Left';
                eidText.style.textWrapping = 'Wrap';
                eidText.id = obj.id + '_eid';
                childElements.push(eidText);
           }
           if(newValue.indexOf('Email') !== -1){
                emailText = new ej.diagrams.TextElement();
                emailText.margin = { left: 0, right: 0, top: 5, bottom: 0 };
                emailText.content = (obj.data).EmailId;
                emailText.style.color = obj.data.color;
                emailText.style.strokeColor = 'none';
                emailText.style.fontSize = obj.data.FontSize;
                emailText.style.fontFamily = obj.data.FontFamily;
                emailText.style.bold = obj.data.IsBold;
                emailText.style.italic = obj.data.IsItalic;
                emailText.style.textDecoration = obj.data.Decoration;
                emailText.style.fill = 'none';
                emailText.horizontalAlignment = 'Left';
                emailText.style.textWrapping = 'Wrap';
                emailText.id = obj.id + '_email';
                childElements.push(emailText);
           }
           if(newValue.indexOf('Phone') !== -1){
                phoneText = new ej.diagrams.TextElement();
                phoneText.margin = { left: 0, right: 0, top: 5, bottom: 0 };
                phoneText.content = (obj.data).PhoneNumber;
                phoneText.style.color = obj.data.color;
                phoneText.style.strokeColor = 'none';
                phoneText.style.fontSize = obj.data.FontSize;
                phoneText.style.fontFamily = obj.data.FontFamily;
                phoneText.style.bold = obj.data.IsBold;
                phoneText.style.italic = obj.data.IsItalic;
                phoneText.style.textDecoration = obj.data.Decoration;
                phoneText.style.fill = 'none';
                phoneText.horizontalAlignment = 'Left';
                phoneText.style.textWrapping = 'Wrap';
                phoneText.id = obj.id + '_phone';
                childElements.push(phoneText);
           }
            childElements.push(line);
            innerStack.children = childElements;
            if(template === 'No image'){
                content.children = [innerStack];
            }else if(template === 'Image at left'){
                content.children = [image, innerStack];
            }
            else{
               content.orientation = 'Vertical';
               content.children = [image, innerStack];
            }
            if(fieldsList.value.length === 0){
                if(template === 'No image'){
                    content.width = 100;
                    content.height = 50;
                }
            }

            return content;
        };
        diagram.ej2_instances[0].dataBind();
        diagram.ej2_instances[0].clear();
        diagram.ej2_instances[0].refresh();
        diagram.ej2_instances[0].fitToPage({mode:'Page',region:'Content'});
        this.updateDiagramViews(diagram.ej2_instances[0]);
    }

     updateDiagramViews(diagram){
        // While calling diagram refresh, the overview is removed from the diagram views causing diagram not visible after load or creating new page.
        const overview = document.getElementById('overview').ej2_instances[0];
        if (diagram.views.length === 1 && diagram.views[0] !== 'overview') {
            diagram.views.push(overview.element.id);
            diagram.views[overview.element.id] = overview;
        }
    }

    modifyNodeTemplate(args) {
        if (expandable.checked) {
            expandIcon.expandIconShape = 'Minus';
            expandIcon.collapseIconShape = 'Plus';
        } else {
            expandIcon.expandIconShape  ='None';
            expandIcon.collapseIconShape = 'None';
        }
        const fieldsList= document.getElementById('fieldsDropdown').ej2_instances[0];
        const template = args.item ? args.item.text : this.currentShapeTemplate;
        let newValue = args.value ? args.value : fieldsList.value;
        if(args.item && args.item.text){
            if(template !== this.currentShapeTemplate){
                this.currentShapeTemplate = template;
                this.updateNodeTemplate(newValue, template, fieldsList);
            }
        }else{
            this.updateNodeTemplate(newValue, template, fieldsList);
        }
    }

    insertOrRemovePicture (args){
        let option = args.item.text;
        switch(option){
            case 'Insert':
            case 'Change':
                document.getElementById('pictureUpload').click();
                break;
            case 'Delete':
            case 'Show/Hide':
                this.removePicture(option);
        }
    };
    // To remove the picture of the node.
    removePicture (option){
        let node = diagram.ej2_instances[0].selectedItems.nodes[0];
        let id = diagram.ej2_instances[0].selectedItems.nodes[0].data.Id;
        let nodeObj = diagram.ej2_instances[0].dataSourceSettings.dataSource.dataSource.json.find((obj) => obj.Id === id);
        var imageTag = document.getElementById( diagram.ej2_instances[0].selectedItems.nodes[0].id+'_picimage');
        if(option === 'Delete'){
            nodeObj.ImageUrl = '';
            if (imageTag) {
                imageTag.href.baseVal = '';
            }
            this.removeImageFromWrapper(node);
        }else{
            if (nodeObj.ImageUrl !== '') {
                this.showHidePictures.push({ id: nodeObj.Id, imageUrl: nodeObj.ImageUrl });
                nodeObj.ImageUrl = '';
                if (imageTag) {
                    imageTag.href.baseVal = '';
                }
                this.removeImageFromWrapper(node);
              } else {
                let obj = this.showHidePictures.find((item) => item.id === nodeObj.Id);
                nodeObj.ImageUrl = obj ? obj.imageUrl : '';
                if (imageTag) {
                    imageTag.href.baseVal = obj ? obj.imageUrl : '';
                }
                this.addImageToWrapper(node, obj);
                // Find the index of the object in showHidePictures
                let index = this.showHidePictures.findIndex((item) => item.id === nodeObj.Id);
                // If the object exists in showHidePictures, remove it using splice()
                if (index !== -1) {
                    this.showHidePictures.splice(index, 1);
                }
              }
        }
    };
    addImageToWrapper (node, obj, url) {
        if (node.wrapper && node.wrapper.children && node.wrapper.children[0] && node.wrapper.children[0].children) {
            // Use obj?.imageUrl for optional chaining, or url as a fallback, or an empty string as the default.
            const imageUrl = obj?.imageUrl || url || '';

            // Iterate over each child and set the source to the determined imageUrl
            for (let i = 0; i < node.wrapper.children[0].children.length; i++) {
                let child = node.wrapper.children[0].children[i];

                // Ensure the child actually has a source property before setting it
                if (child instanceof ej.diagrams.ImageElement) {
                    child.source = imageUrl;
                }
            }
        }
    }
    removeImageFromWrapper (node) {
        if(node.wrapper.children[0].children) {
            for (let i=0 ; i< node.wrapper.children[0].children.length; i++) {
                let child = node.wrapper.children[0].children[i];
                if (child && child instanceof ej.diagrams.ImageElement) {
                    child.source = '';
                }
            }
        }
    }

}

class PaperSize {
    constructor() {
        // Define properties or methods if needed
    }
}

export default UtilityMethods;

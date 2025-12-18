
class DiagramClientSideEvents {
    constructor() {
        this.currentShapeTemplate = 'Image at left'
    }

    // Selection change event.
    selectionChange(args) {
        if (args.state === 'Changed') {
            if (args.newValue.length > 0) {
                this.applyFillColor(args.newValue);
                this.enableItems();
            }
            if (
                args.oldValue.length > 0 &&
                (args.newValue.length === 0 || args.oldValue[0].id !== args.newValue[0].id)
            ) {
                this.removeFillColor(args.oldValue);
            }
            if (args.newValue.length === 0) {
                this.disableItems();
            }
        }
    }
     historyChange(args) {
        const toolbarContainer = document.getElementsByClassName('db-toolbar-container')[0];
        toolbarContainer.classList.remove('db-undo', 'db-redo');
    }
    // To apply fill color to the selected node.
    applyFillColor(obj) {
        obj.forEach(item => {
            if (item instanceof ej.diagrams.Node) {
                const outerContainer = document.getElementById(`${item.id}_outerstack`);
                outerContainer.style.fill = item.data.RatingColor;
                 item.style.fill = item.data.RatingColor;
            }
        });
        diagram.ej2_instances[0].dataBind();
    }

    // To remove fill color of selected node.
    removeFillColor(obj) {
        obj.forEach(item => {
            if (item instanceof ej.diagrams.Node) {
                const outerContainer = document.getElementById(`${item.id}_outerstack`);
                outerContainer.style.fill = item.data.Fill;
                item.style.fill = item.data.Fill;
            }
        });
        diagram.ej2_instances[0].dataBind();
    }

    // To execute user handle click.
    onUserHandleMouseDown(args) {
        const option = args.element.name;
        switch (option) {
            case 'Add New Child':
                this.addChild(args);
                break;
            case 'Expand':
            case 'Collapse':
                this.expandCollapse(args);
                break;
            case 'Edit Fields':
                this.editFields(args);
                break;
        }
    }

    // To enable items when a node is selected.
    enableItems() {
        if (this.currentShapeTemplate !== 'No image') {
            const pictureDropdown = document.getElementById('pictureDropdown');
            pictureDropdown.style.cssText = 'pointer-events: auto !important; opacity:1';
        }
        const assistantBtn = document.getElementById('addAssistantBtn');
        assistantBtn.style.cssText = 'pointer-events: auto !important; opacity:1; font-size:10px';
        const fieldsList= document.getElementById('fieldsDropdown').ej2_instances[0];
        if (fieldsList.value.length > 0) {
            const labelStyleItems = document.getElementsByClassName('item-singleSelect');
            Array.from(labelStyleItems).forEach(item => {
                item.style.cssText = 'pointer-events: auto !important; opacity:1';
            });
        }

        const colorItems = document.getElementsByClassName('item-singleSelectColor');
        Array.from(colorItems).forEach(item => {
            item.style.cssText = 'pointer-events: auto !important; opacity:1';
        });
    }

    // To disable items when no node is selected.
    disableItems() {
        const pictureDropdown = document.getElementById('pictureDropdown');
        pictureDropdown.style.cssText = 'pointer-events: none !important; opacity:0.5';
        const assistantBtn = document.getElementById('addAssistantBtn');
        assistantBtn.style.cssText = 'pointer-events: none !important; opacity:0.5; font-size:10px';

        const labelStyleItems = document.getElementsByClassName('item-singleSelect');
        Array.from(labelStyleItems).forEach(item => {
            item.style.cssText = 'pointer-events: none !important; opacity:0.5';
        });

        const colorItems = document.getElementsByClassName('item-singleSelectColor');
        Array.from(colorItems).forEach(item => {
            item.style.cssText = 'pointer-events: none !important; opacity:0.5';
        });
    }

    // To add a child to the selected node.
    addChild(args) {
        var diagramElement = document.getElementById('diagram');
        if (diagramElement) {
            var diagram = diagramElement.ej2_instances[0];
            if (diagram.selectedItems.nodes.length > 0) {
                const data = diagram.dataSourceSettings.dataSource.dataSource.json;
                const newData = [
                    {
                        Id: ej.diagrams.randomId(),
                        Name: 'Name',
                        Designation: 'Designation',
                        RatingColor: '#C34444',
                        ReportingPerson: diagram.selectedItems.nodes[0].data.Id,
                        ImageUrl: './images/yoshi.png',
                        Team: 'JavaScript',
                        EmployeeID: `SYNC10${data.length + 1}`,
                        EmailId: `newEmployee${data.length + 1}@gmail.com`,
                        PhoneNumber: `0324 - 18193${data.length + 1}`,
                        IsBold: false,
                        IsItalic: false,
                        Decoration: 'None',
                        FontFamily: 'Arial',
                        FontSize: 12,
                        color: 'black',
                        Fill: 'white',
                        StrokeColor: 'black'
                    }
                ];

                const newNode = {
                    id: ej.diagrams.randomId(),
                    data: newData[0],
                    width: 100,
                    height: 50
                };
                diagram.add(newNode);

                const newConnector = {
                    id: ej.diagrams.randomId(),
                    sourceID: diagram.selectedItems.nodes[0].id,
                    targetID: newNode.id
                };
                diagram.add(newConnector);
                diagram.dataSourceSettings.dataSource.dataSource.json = data.concat(newData);
                diagram.doLayout();
            }
        }

    }

    // To append values of the selected node to respective textboxes and open the editNode dialog box.
    editFields(args) {
        const editBox = document.getElementById('editNodeDialog').ej2_instances[0];
        const name = document.getElementById('nodeName');
        const designation = document.getElementById('nodeRole');
        const employeeID = document.getElementById('nodeEmployeeID');
        const team = document.getElementById('nodeTeam');
        const email = document.getElementById('nodeEmail');
        const phoneNo = document.getElementById('nodePhoneNumber');
        const node = diagram.ej2_instances[0].selectedItems.nodes[0];

        name.value = node.data.Name;
        designation.value = node.data.Designation;
        employeeID.value = node.data.EmployeeID;
        team.value = node.data.Team;
        email.value = node.data.EmailId;
        phoneNo.value = node.data.PhoneNumber;
        editBox.show();
    }

    // To update the zoom slider value based on diagram zoom.
      scrollChange(args) {
        if (args.panState === 'Progress') {
            const zoomValue = parseFloat(args.source.scrollSettings.currentZoom);
            zoomSlider.ej2_instances[0].value = zoomValue * 100;
            document.getElementById('zoomSliderText').value = `${Math.round(zoomValue * 100)}%`;
        }
    }

    // Collection change event.
    collectionChange (args) {
        if (args.state === 'Changed' && args.type === 'Removal') {
            let node = args.element;
            let data = node.data;
            if (data) {
                let filterData = diagram.ej2_instances[0].dataSourceSettings.dataSource.dataSource.json.filter(x=>x.Name === data.Name);
                let index = diagram.ej2_instances[0].dataSourceSettings.dataSource.dataSource.json.indexOf(filterData[0]);
                diagram.ej2_instances[0].dataSourceSettings.dataSource.dataSource.json.splice(index,1);
            }
        }
    }
}

export default DiagramClientSideEvents;

class SketchPad{
    constructor(container,size=400){
        
        this.canvas = document.createElement('canvas')

        this.canvas.width = size;
        this.canvas.height = size
        this.canvas.style = `
            background-color:white;
            box-shadow:0px 0px 10px 2px black;
        `;

        container.appendChild(this.canvas)

        const lineBreak = document.createElement('br')
        container.appendChild(lineBreak)

        this.undoButton = document.createElement('button')
        this.undoButton.innerHTML = "Delete"
    
        container.appendChild(this.undoButton)
        this.isDrawing = false
        this.paths = []
        

        this.context = this.canvas.getContext('2d')
        this.reset()
        this.#redraw()
        this.#addEventListeners()
    }
    #getMouse(event){
        const rectangle = this.canvas.getBoundingClientRect()

        return [
            Math.round(event.clientX-rectangle.left),
            Math.round(event.clientY-rectangle.top)
        ];

    }
    reset(){
        this.paths=[]
        this.isDrawing=false
        this.#redraw()
    }
    #addEventListeners(){
        this.canvas.onmousedown = (event)=>{
           const mouse = this.#getMouse(event)

            this.paths.push([mouse])
            this.isDrawing = true

        }
        this.canvas.onmousemove = (event)=>{
            if (this.isDrawing) {

                

                const mouse = this.#getMouse(event)
                const lastPath = this.paths[this.paths.length-1]

                lastPath.push(mouse)

                this.#redraw()
                
            } 
        };
        this.canvas.onmouseup = ()=>{
            this.isDrawing = false
        }
        this.canvas.ontouchstart = (event)=>{
            const location = event.touches[0]
            this.canvas.onmousedown(location)
        }
        this.canvas.ontouchmove = (event)=>{
            const location = event.touches[0]
            this.canvas.onmousemove(location)
        }
        this.canvas.ontouchend = ()=>{
            
            this.canvas.onmouseup()
        }
        this.undoButton.onclick=()=>{
            this.paths.pop();
            this.#redraw();
        }
    };
    #redraw(){
        this.context.clearRect(0,0,
            this.canvas.width,this.canvas.height
        )
        draw.paths(this.context,this.paths);

        if(this.paths.length>0){
            this.undoButton.disabled = false;
        }else{
            this.undoButton.disabled = true
        }
    }

    
}
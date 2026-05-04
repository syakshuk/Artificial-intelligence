import Document from 'html-document';
import * as fs from 'node:fs';
import pkg from 'chart.js';
const {Chart} = pkg;

const nodeCount = 10;
let graph = [];

class Environment
{
    uid;
    name;
    initializationTime;
    terminationTime;
    
    constructor(name)
    {
        let id = new UID();
        this.uid = id.text;
        
        this.name = name;
        
        this.initializationTime = Date.now();
    }
}

class UID
{
    text;
    
    constructor()
    {
        this.text = Date.now().toString();    
    }
}


class Machine 
{
    environment;
    model;
    
    constructor(machineName)
    {
        this.environment = new Environment(machineName);        
    }
    
    start(modelName)
    {
        this.model = new Model(modelName);
    }
    
    turnOff()
    {
        
    }
    
    createGraph(graphName)
    {
        let graph = new Graph(graphName);
        
        for(let i = 1; i <= nodeCount; i++)
        {
        
            let x1 = Math.random();
            let y1 = Math.random();
            let x2 = Math.random();
            let y2 = Math.random();
            
            graph.addNode(i.toString() + '.' + '1', x1, y1);
            graph.addNode(i.toString() + '.' + '2', x2, y2);
            graph.addEdge(i.toString() + '.' + '3', x1, y1, x2, y2);
        }
        
        this.model.repository.push(graph);  
    }
}

class Model
{
    environment;
    repository;
    
    constructor(name)
    {
        this.environment = new Environment(name);
        this.repository = [];
    }
}

class Graph
{
    environment;
    nodes;
    edges;
    
    constructor(name)
    {
        this.environment = new Environment(name);
        this.nodes = [];
        this.edges = [];
    }
    
    addNode(name, x, y)
    {
        let node = new Node(name, x, y);
        this.nodes.push(node);
    }
    
    addEdge(name, x1, y1, x2, y2)
    {
        let edge = new Edge(name, x1, y1, x2, y2);
        this.edges.push(edge);
    }
 
    printNodes()
    {
        for(let i = 0; i <= (this.nodes.length - 1); i++)
        {
            let node = this.nodes[i];
            console.log('name:' + node.environment.name + ', x = ' + node.x + ', y = ' + node.y);
        }     
        console.log('\n');
    }
    
    printEdges()
    {
        for(let i = 0; i <= (this.edges.length - 1); i++)
        {
            let edge = this.edges[i];
            
            console.log('name:' + edge.environment.name
            + ', x1 = ' + edge.x1 + ', y1 = ' + edge.y1
            + ', x2 = ' + edge.x2 + ', y2 = ' + edge.y2);
        }        
        console.log('\n');
    }

    draw()
    {
        const content = new Uint8Array(Buffer.from('chartTemplate.html'));
        
        fs.writeFile('./graph.html', content, err => {
            if (err) {
                console.error(err);
            }
        });
        
        const document = new Document();
        const ctx = document.getElementById('graph');
        
        let labels = [];
        let nodeDataArray = [];
        
        for(let i = 0; i <= (this.nodes.length - 1); i++)
        {
            let node = this.nodes[i];
            labels.push(node.x);
            nodeDataArray.push(node.y)
        }
        
        const data = {
          labels: labels,
          datasets: [{
            label: this.environment.name,
            data: nodeDataArray,
            fill: false,
            borderColor: 'rgb(75, 192, 192)',
          }]
        };
        
        const config = {
          type: 'line',
          data: data,
          options: {
            animations: {
              tension: {
                duration: 1000,
                easing: 'linear',
                from: 1,
                to: 0,
                loop: true
              }
            },
            scales: {
              y: { // defining min and max so hiding the dataset does not change scale range
                min: 0,
                max: 1
              }
            }
          }
        };
        
        const myChart = new Chart(ctx, config);
    }
}

class Node
{
    environment;
    x;
    y;
    
    constructor(name, x, y)
    {
        this.environment = new Environment(name);
        this.x = x;
        this.y = y;
    }
}

class Edge
{
    environment;
    x1;
    y1;
    x2;
    y2;
    
    constructor(name, x1, y1, x2, y2)
    {
        this.environment = new Environment(name);
        this.x1 = x1;
        this.y1 = y1;
        this.x2 = x2;
        this.y2 = y2;
    }
}

class Relation
{
    name;
    uid;
    
    constructor(name)
    {
        
    }
}

function runAI() 
{
    let machine = new Machine('0.0.1.Machine');
    machine.start('0.0.1.Model');
    machine.createGraph('0.0.1.Graph');
    return machine;
}

export{runAI};
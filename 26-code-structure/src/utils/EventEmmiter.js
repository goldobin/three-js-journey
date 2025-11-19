export default class EventEmitter {
    constructor() {
        this.callbacks = {}
        this.callbacks.base = {}
    }
    
    /**
     * @param {string} names
     * @param {function} callback
     * @returns {EventEmitter}
     */
    on(names, callback) {
        // Errors
        if (typeof names === 'undefined' || names === '') {
            console.warn('wrong names')
            return this
        }
        
        if (typeof callback === 'undefined') {
            console.warn('wrong callback')
            return this
        }
        
        // Resolve names
        const resolvedNames = this.resolveNames(names)
        
        // Each name
        resolvedNames.forEach(n => {
            // Resolve name
            const name = this.resolveName(n)
            
            // Create namespace if not exist
            if (!(this.callbacks[ name.namespace ] instanceof Object))
                this.callbacks[ name.namespace ] = {}
            
            // Create callback if not exist
            if (!(this.callbacks[ name.namespace ][ name.value ] instanceof Array))
                this.callbacks[ name.namespace ][ name.value ] = []
            
            // Add callback
            this.callbacks[ name.namespace ][ name.value ].push(callback)
        })
        
        return this
    }
    
    /**
     *
     * @param {string} names
     * @returns {EventEmitter}
     */
    off(names) {
        // Errors
        if (typeof names === 'undefined' || names === '') {
            console.warn('wrong name')
            return this
        }
        
        // Resolve names
        const resolvedNames = this.resolveNames(names)
        
        // Each name
        resolvedNames.forEach(n => {
            // Resolve name
            const name = this.resolveName(n)
            
            if (name.namespace !== 'base' && name.value === '') {
                // Remove namespace
                delete this.callbacks[ name.namespace ]
            } else {
                // Remove specific callback in namespace
                // Default
                if (name.namespace === 'base') {
                    // Try to remove from each namespace
                    for (const namespace in this.callbacks) {
                        if (
                            this.callbacks[ namespace ] instanceof Object &&
                            this.callbacks[ namespace ][ name.value ] instanceof Array
                        ) {
                            delete this.callbacks[ namespace ][ name.value ]
                            
                            // Remove namespace if empty
                            if (Object.keys(this.callbacks[ namespace ]).length === 0)
                                delete this.callbacks[ namespace ]
                        }
                    }
                } else if (
                    this.callbacks[ name.namespace ] instanceof Object &&
                    this.callbacks[ name.namespace ][ name.value ] instanceof Array
                ) {
                    // Specified namespace
                    delete this.callbacks[ name.namespace ][ name.value ]
                    
                    // Remove namespace if empty
                    if (Object.keys(this.callbacks[ name.namespace ]).length === 0)
                        delete this.callbacks[ name.namespace ]
                }
            }
        })
        
        return this
    }
    
    
    /**
     * @param {string} name
     * @param {[]} args
     * @returns {any|null}
     */
    trigger(name, args) {
        // Errors
        if (typeof name === 'undefined' || name === '') {
            console.warn('wrong name')
            return null
        }
        
        let finalResult = null
        let result = null
        
        // Default args
        const callArgs = args instanceof Array ? args : []
        
        // Resolve names (should on have one event)
        let resolvedNames = this.resolveNames(name)
        
        // Resolve name
        resolvedNames = this.resolveName(resolvedNames[ 0 ])
        
        // Default namespace
        if (resolvedNames.namespace === 'base') {
            // Try to find callback in each namespace
            for (const namespace in this.callbacks) {
                if (this.callbacks[ namespace ] instanceof Object && this.callbacks[ namespace ][ resolvedNames.value ] instanceof Array) {
                    this.callbacks[ namespace ][ resolvedNames.value ].forEach(function (callback) {
                        result = callback.apply(this, callArgs)
                        
                        if (typeof finalResult === 'undefined') {
                            finalResult = result
                        }
                    })
                }
            }
        }
        
        // Specified namespace
        else if (this.callbacks[ resolvedNames.namespace ] instanceof Object) {
            if (resolvedNames.value === '') {
                console.warn('wrong name')
                return null
            }
            
            this.callbacks[ resolvedNames.namespace ][ resolvedNames.value ].forEach(function (callback) {
                result = callback.apply(this, callArgs)
                
                if (typeof finalResult === 'undefined')
                    finalResult = result
            })
        }
        
        return finalResult
    }
    
    /**
     * @param {string} names
     * @returns {string[]}
     */
    resolveNames(names) {
        return names
            .replace(/[^a-zA-Z0-9 ,/.]/g, '')
            .replace(/[,/]+/g, ' ')
            .split(' ')
    }
    
    /**
     *
     * @param {string} name
     * @returns {{original: string, namespace: string, value: string}}
     */
    resolveName(name) {
        const parts = name.split('.')
        const newName = {
            original: name,
            namespace: 'base',
            value: parts[ 0 ]
        }
        
        // Specified namespace
        if (parts.length > 1 && parts[ 1 ] !== '') {
            newName.namespace = parts[ 1 ]
        }
        
        return newName
    }
}
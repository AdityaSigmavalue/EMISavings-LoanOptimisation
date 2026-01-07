import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom'

export const useQueryParams = () => {
    const [searchParams,setSearchparams] = useSearchParams();

    useEffect( ()=>{
        setSearchparams({bankName:"HDFC Bank",loanType:'Home Loan'});
    },[])

    return {
        bankName: searchParams.get('bankName') || 'HDFC Bank',
        loanType: searchParams.get('loanType') || 'Home Loan',
    }

}